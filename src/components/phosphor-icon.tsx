import { Icon, type IconifyIcon } from "@iconify/react/offline"

export function PhosphorIcon({ icon, size = 20 }: { icon: IconifyIcon; size?: number }) {
  return <Icon icon={icon} width={size} height={size} aria-hidden="true" focusable="false" />
}
