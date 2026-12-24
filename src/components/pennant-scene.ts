import {
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  DynamicDrawUsage,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  WebGLRenderer,
} from "three"
import type { House } from "@/data/houses"

export type PennantScene = {
  changeHouse: (house: House, direction: number) => void
  dispose: () => void
}

const railHeight = 1.12
const clothWidth = 1.48
const clothHeight = 2.22
const restAngle = -0.17
const edgeAngle = 1.51
const turnDuration = 550

function paintFabric(context: CanvasRenderingContext2D, house: House) {
  const { width, height } = context.canvas
  context.fillStyle = house.color
  context.fillRect(0, 0, width, height)

  const weave = context.createPattern(makeWeave(), "repeat")
  if (weave) {
    context.fillStyle = weave
    context.fillRect(0, 0, width, height)
  }

  const hem = context.createLinearGradient(0, 0, 0, height)
  hem.addColorStop(0, "#100a075c")
  hem.addColorStop(0.04, "#ffffff1f")
  hem.addColorStop(0.09, "#08030200")
  hem.addColorStop(0.92, "#08030200")
  hem.addColorStop(1, "#25150834")
  context.fillStyle = hem
  context.fillRect(0, 0, width, height)

  context.fillStyle = house.ink
  context.strokeStyle = house.ink
  context.fillRect(21, 71, width - 42, 10)
  context.fillRect(21, 85, width - 42, 2)
  context.fillRect(21, 528, width - 42, 10)
  context.fillRect(21, 542, width - 42, 2)
  context.save()
  context.globalAlpha = 0.78
  context.lineWidth = 2.3
  context.setLineDash([4, 4])
  context.strokeRect(20, 21, width - 40, height - 45)
  context.restore()

  context.textAlign = "center"
  context.font = "bold 340px Georgia, serif"
  context.shadowColor = "#17130e70"
  context.shadowBlur = 1.5
  context.shadowOffsetY = 2
  context.fillText(house.name[0], width / 2, 433)
  context.shadowColor = "transparent"

  // A second pass lets the weave show through the printed design.
  if (weave) {
    context.save()
    context.globalAlpha = 0.48
    context.fillStyle = weave
    context.fillRect(0, 0, width, height)
    context.restore()
  }
}

function makeWeave() {
  const tile = document.createElement("canvas")
  tile.width = 48
  tile.height = 48
  const context = tile.getContext("2d")
  if (!context) return tile

  for (let y = 0; y < 48; y += 2) {
    const offset = y % 4
    for (let x = 0; x < 48; x += 4) {
      context.fillStyle = "#160d092b"
      context.fillRect((x + offset) % 48, y, 2, 1)
      context.fillStyle = "#fff8ed2e"
      context.fillRect((x + offset + 2) % 48, y + 1, 2, 1)
    }
  }
  return tile
}

export function createPennantScene(
  host: HTMLElement,
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  initialHouse: House,
  onLost: () => void,
): PennantScene {
  const textureImage = document.createElement("canvas")
  textureImage.width = 512
  textureImage.height = 768
  const fabricContext = textureImage.getContext("2d")
  if (!fabricContext) throw new Error("Cloth texture is unavailable")

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const scene = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 20)
  camera.position.set(0, 0.07, 5)
  camera.lookAt(0, 0, 0)
  scene.add(new HemisphereLight("#fff8ef", "#7d8a95", 1.68))
  const windowLight = new DirectionalLight("#fffaf3", 2.35)
  windowLight.position.set(-3.5, 2.8, 2.45)
  scene.add(windowLight)

  const pennant = new Group()
  scene.add(pennant)
  const geometry = new PlaneGeometry(1, 1, 34, 26)
  const positions = geometry.getAttribute("position")
  const uv = geometry.getAttribute("uv")
  if ("setUsage" in positions) positions.setUsage(DynamicDrawUsage)

  const textile = new CanvasTexture(textureImage)
  textile.colorSpace = SRGBColorSpace
  textile.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4)
  const cloth = new MeshStandardMaterial({ map: textile, roughness: 0.96, side: DoubleSide })
  pennant.add(new Mesh(geometry, cloth))

  const sleeve = new MeshStandardMaterial({ roughness: 0.98 })
  const sleeveMesh = new Mesh(new CylinderGeometry(0.037, 0.037, clothWidth, 16), sleeve)
  sleeveMesh.rotation.z = Math.PI / 2
  sleeveMesh.position.y = railHeight
  pennant.add(sleeveMesh)

  const wood = new MeshStandardMaterial({ color: "#79573c", roughness: 0.63 })
  const rail = new Mesh(new CylinderGeometry(0.029, 0.029, 1.84, 16), wood)
  rail.rotation.z = Math.PI / 2
  rail.position.y = railHeight
  pennant.add(rail)

  const brass = new MeshStandardMaterial({ color: "#9f774c", roughness: 0.53, metalness: 0.22 })
  const finialGeometry = new SphereGeometry(0.047, 16, 12)
  for (const side of [-1, 1]) {
    const cap = new Mesh(finialGeometry, brass)
    cap.position.set(side * 0.93, railHeight, 0)
    pennant.add(cap)
  }

  let currentHouse = initialHouse
  let frame = 0
  let disposed = false

  function dress(house: House) {
    currentHouse = house
    paintFabric(fabricContext!, house)
    textile.needsUpdate = true
    sleeve.color.set(house.color)
  }

  function drape(swing: number, phase: number) {
    for (let i = 0; i < uv.count; i += 1) {
      const u = uv.getX(i)
      const fall = 1 - uv.getY(i)
      const x = (u - 0.5) * (clothWidth - 0.045 * fall)
      const notch = 0.43 * (1 - Math.abs(2 * u - 1))
      const hem = (Math.max(0, fall - 0.66) / 0.34) ** 1.4
      const y = railHeight - fall * clothHeight + notch * hem
      // The rail pins the top edge. Folds deepen toward the hem as the cloth turns.
      const folds = (
        0.084 * Math.sin(5 * Math.PI * (u + 0.02) + 0.34 * fall) +
        0.026 * Math.cos(9 * Math.PI * (u - 0.015) - 0.42 * fall) +
        0.031 * Math.cos(2 * Math.PI * (u - 0.19))
      ) * Math.sin(fall * 1.7)
      const ripple = swing * fall * fall * Math.sin(6.2 * u - 2.7 * fall + phase)
      positions.setXYZ(i, x + swing * fall * 0.26, y, folds + ripple)
    }
    positions.needsUpdate = true
    geometry.computeVertexNormals()
  }

  function draw() {
    if (!disposed) renderer.render(scene, camera)
  }

  function resize() {
    const { width, height } = host.getBoundingClientRect()
    if (!width || !height || disposed) return
    const aspect = width / height
    const vertical = Math.max(1.34, 1.06 / aspect)
    camera.left = -vertical * aspect
    camera.right = vertical * aspect
    camera.top = vertical
    camera.bottom = -vertical
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65))
    renderer.setSize(width, height, false)
    draw()
  }

  dress(initialHouse)
  drape(0, 0)
  pennant.rotation.y = restAngle

  const size = new ResizeObserver(resize)
  size.observe(host)
  resize()
  canvas.addEventListener("webglcontextlost", onLost)

  return {
    changeHouse(house, direction) {
      cancelAnimationFrame(frame)
      if (disposed) return

      const fromAngle = pennant.rotation.y
      const fromOffset = pennant.position.x
      const start = performance.now()
      let changed = currentHouse.slug === house.slug
      function turn(now: number) {
        const t = Math.min(1, (now - start) / turnDuration)
        const leaving = t < 0.46
        if (leaving) {
          const ease = (t / 0.46) ** 2
          pennant.rotation.y = fromAngle + (-direction * edgeAngle - fromAngle) * ease
          pennant.position.x = fromOffset + (-direction * 0.28 - fromOffset) * ease
        } else {
          if (!changed) {
            dress(house)
            changed = true
          }
          const remaining = (1 - (t - 0.46) / 0.54) ** 3
          pennant.rotation.y = restAngle + (direction * edgeAngle - restAngle) * remaining
          pennant.position.x = direction * 0.28 * remaining
        }
        drape(direction * 0.14 * Math.sin(t * Math.PI), t * 5)
        draw()
        if (t < 1) frame = requestAnimationFrame(turn)
      }
      frame = requestAnimationFrame(turn)
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(frame)
      canvas.removeEventListener("webglcontextlost", onLost)
      size.disconnect()
      textile.dispose()
      cloth.dispose()
      wood.dispose()
      brass.dispose()
      sleeve.dispose()
      geometry.dispose()
      rail.geometry.dispose()
      sleeveMesh.geometry.dispose()
      finialGeometry.dispose()
      renderer.dispose()
      if (!context.isContextLost()) renderer.forceContextLoss()
    },
  }
}
