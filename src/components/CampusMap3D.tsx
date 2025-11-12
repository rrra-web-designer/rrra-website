"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Building2, MapPin, Users, Eye, EyeOff, Search, Filter, Grid3X3 } from "lucide-react"
import { Input } from "@/components/ui/input"

interface BuildingData {
  id: string
  name: string
  fullName: string
  x: number
  y: number
  isOffice?: boolean
}

const buildingsData: BuildingData[] = [
  { id: "LE", name: "Leeds", fullName: "Leeds House", x: 180, y: 220 },
  { id: "RU", name: "Russell", fullName: "Russell House", x: 240, y: 340 },
  { id: "GR", name: "Glengarry", fullName: "Glengarry House", x: 260, y: 480 },
  { id: "SP", name: "Prescott", fullName: "Prescott House", x: 420, y: 320 },
  { id: "FR", name: "Frontenac", fullName: "Frontenac House", x: 590, y: 560 },
  { id: "LH", name: "Lanark", fullName: "Lanark House", x: 600, y: 620 },
  { id: "SD", name: "Stormont/Dundas", fullName: "Stormont & Dundas House", x: 820, y: 180 },
  { id: "GH", name: "Grenville", fullName: "Grenville House", x: 1010, y: 460 },
  { id: "LX", name: "Lennox", fullName: "Lennox & Addington House", x: 1010, y: 520 },
  { id: "RH", name: "Renfrew", fullName: "Renfrew House", x: 1010, y: 570 },
  { id: "PH", name: "Pembroke", fullName: "Pembroke House", x: 1010, y: 630 },
  { id: "TC", name: "RRRA Office", fullName: "Teraanga Commons (RRRA Office)", x: 820, y: 360, isOffice: true }
]

function GridBackground() {
  return (
    <defs>
      <pattern id="grid-minor" x="0" y="0" width="56" height="56" patternUnits="userSpaceOnUse">
        <rect width="56" height="56" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
      </pattern>
      <pattern id="grid-major" x="0" y="0" width="224" height="224" patternUnits="userSpaceOnUse">
        <rect width="224" height="224" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" />
      </pattern>
      <radialGradient id="vignette" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor="rgba(255,255,255,0)" />
        <stop offset="100%" stopColor="rgba(0,0,0,0.04)" />
      </radialGradient>
      
      {/* Shadow filters */}
      <filter id="marker-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.15"/>
      </filter>
      
      <filter id="marker-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge> 
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      
      {/* Halo effect */}
      <filter id="halo" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="18" result="halo"/>
        <feFlood floodColor="var(--primary)" floodOpacity="0.25"/>
        <feComposite in2="halo" operator="in"/>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
  )
}

function BuildingMarker({ 
  building, 
  isHovered, 
  isVisible,
  isHighlighted = false,
  onHover, 
  onClick,
  shouldReduceMotion 
}: { 
  building: BuildingData
  isHovered: boolean
  isVisible: boolean
  isHighlighted?: boolean
  onHover: (id: string | null) => void
  onClick: (building: BuildingData) => void
  shouldReduceMotion: boolean
}) {
  if (!isVisible) return null

  const markerWidth = 72 * 1.15
  const markerHeight = 108 * 1.15
  const isOffice = building.isOffice

  return (
    <g 
      className="cursor-pointer"
      onMouseEnter={() => onHover(building.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(building)}
      role="button"
      aria-label={`Residence: ${building.fullName}`}
      tabIndex={0}
    >
      {/* Hit area for touch */}
      <circle
        cx={building.x}
        cy={building.y - markerHeight/4}
        r="44"
        fill="transparent"
        className="cursor-pointer"
      />
      
      {/* Halo effect on hover or highlight */}
      {(isHovered || isHighlighted) && (
        <rect
          x={building.x - markerWidth/2}
          y={building.y - markerHeight + 10}
          width={markerWidth}
          height={markerHeight}
          rx="14"
          fill={isHighlighted ? "var(--primary)" : isOffice ? "var(--primary)" : "var(--accent)"}
          opacity={isHighlighted ? "0.4" : "0.25"}
          filter="url(#halo)"
        />
      )}
      
      {/* Main marker */}
      <motion.g
        animate={shouldReduceMotion ? {} : {
          y: isHovered ? -4 : 0,
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {/* Marker background */}
        <rect
          x={building.x - markerWidth/2}
          y={building.y - markerHeight + 10}
          width={markerWidth}
          height={markerHeight}
          rx="14"
          fill={isHighlighted ? "var(--primary)" : isOffice ? "var(--primary)" : "var(--accent)"}
          filter="url(#marker-shadow)"
          className={((isOffice || isHighlighted) && !shouldReduceMotion) ? "animate-pulse" : ""}
          style={{
            animationDuration: (isOffice || isHighlighted) ? "2400ms" : undefined,
            transformOrigin: `${building.x}px ${building.y - markerHeight/2}px`,
            opacity: isHighlighted ? 0.9 : 1
          }}
        />
        
        {/* Inner glow */}
        <rect
          x={building.x - markerWidth/2 + 2}
          y={building.y - markerHeight + 12}
          width={markerWidth - 4}
          height={markerHeight - 4}
          rx="12"
          fill="rgba(255,255,255,0.1)"
        />
        
        {/* Building icon */}
        <Building2 
          x={building.x - 12}
          y={building.y - markerHeight/2 - 12}
          width="24"
          height="24"
          className="text-white"
          style={{ opacity: 0.9 }}
        />
      </motion.g>
      
      {/* Label pill */}
      <g style={{ fontFamily: "'Rethink Sans', sans-serif" }}>
        <rect
          x={building.x - (building.id.length * 8)}
          y={building.y - markerHeight - 45}
          width={building.id.length * 16}
          height="30"
          rx="15"
          fill="rgba(255,255,255,0.95)"
          stroke="rgba(0,0,0,0.08)"
          strokeWidth="1"
          filter="url(#marker-shadow)"
        />
        <text
          x={building.x}
          y={building.y - markerHeight - 25}
          textAnchor="middle"
          fontSize="16"
          fontWeight="600"
          fill="var(--foreground)"
          className="select-none"
        >
          {building.id}
        </text>
      </g>
      
      {/* Office callout */}
      {isOffice && (
        <g>
          {/* Leader line */}
          <line
            x1={building.x}
            y1={building.y - markerHeight - 70}
            x2={building.x}
            y2={building.y - markerHeight - 110}
            stroke="var(--primary)"
            strokeWidth="3"
            opacity="0.8"
          />
          
          {/* Callout badge */}
          <rect
            x={building.x - 85}
            y={building.y - markerHeight - 130}
            width="170"
            height="35"
            rx="17"
            fill="var(--primary)"
            filter="url(#marker-shadow)"
          />
          <text
            x={building.x}
            y={building.y - markerHeight - 105}
            textAnchor="middle"
            fontSize="15"
            fontWeight="600"
            fill="white"
            className="select-none"
          >
            Teraanga Commons
          </text>
        </g>
      )}
    </g>
  )
}

function PathwayLine({ 
  fromBuilding, 
  toBuilding, 
  isVisible, 
  shouldReduceMotion 
}: { 
  fromBuilding: BuildingData
  toBuilding: BuildingData
  isVisible: boolean
  shouldReduceMotion: boolean
}) {
  if (!isVisible) return null

  // Create curved path using quadratic bezier
  const midX = (fromBuilding.x + toBuilding.x) / 2
  const midY = Math.min(fromBuilding.y, toBuilding.y) - 50
  
  const path = `M ${fromBuilding.x} ${fromBuilding.y} Q ${midX} ${midY} ${toBuilding.x} ${toBuilding.y}`

  return (
    <g>
      <path
        d={path}
        stroke="var(--primary)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="6,6"
        fill="none"
        opacity="0.8"
        className={shouldReduceMotion ? "" : "animate-pulse"}
        style={{
          animationDuration: shouldReduceMotion ? undefined : "2200ms"
        }}
      />
    </g>
  )
}

function MapLegend({ 
  showResidences, 
  showOffice, 
  onToggleResidences, 
  onToggleOffice 
}: {
  showResidences: boolean
  showOffice: boolean
  onToggleResidences: () => void
  onToggleOffice: () => void
}) {
  return (
    <Card className="absolute bottom-4 left-4 bg-card/95 backdrop-blur border shadow-lg">
      <CardContent className="p-4 space-y-3">
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Campus Map Legend
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "var(--accent)" }}></div>
              <span className="text-sm">Residence Buildings</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleResidences}
              className="h-6 w-6 p-0"
              aria-label={`${showResidences ? 'Hide' : 'Show'} residence buildings`}
            >
              {showResidences ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            </Button>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "var(--primary)" }}></div>
              <span className="text-sm">RRRA Office</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleOffice}
              className="h-6 w-6 p-0"
              aria-label={`${showOffice ? 'Hide' : 'Show'} RRRA office`}
            >
              {showOffice ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function CampusMap3D() {
  const [hoveredBuilding, setHoveredBuilding] = useState<string | null>(null)
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingData | null>(null)
  const [showResidences, setShowResidences] = useState(true)
  const [showOffice, setShowOffice] = useState(true)
  const [showPathway, setShowPathway] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const shouldReduceMotion = useReducedMotion()

  const handleBuildingClick = (building: BuildingData) => {
    setSelectedBuilding(building)
  }

  const filteredBuildings = buildingsData.filter(building => 
    building.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    building.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    building.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const leBuilding = buildingsData.find(b => b.id === "LE")!
  const tcBuilding = buildingsData.find(b => b.id === "TC")!

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full space-y-8"
    >
      {/* Header Section */}
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Interactive Campus Map
          </Badge>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Rideau River Residences
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our residence buildings and discover the RRRA office. Click any building for detailed information.
          </p>
        </motion.div>
      </div>

      {/* Main Map Container */}
      <div 
        className="relative w-full rounded-3xl bg-gradient-to-br from-background via-background to-muted/20 shadow-xl border border-border/50 overflow-hidden"
        style={{ minHeight: "720px" }}
      >
        {/* Glass morphism overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        
        <div className="relative p-6 md:p-8 space-y-6">
          {/* Search and Filter Controls */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 items-center justify-between"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search buildings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={showResidences ? "default" : "outline"}
                size="sm"
                onClick={() => setShowResidences(!showResidences)}
                className="gap-2"
              >
                <Building2 className="h-4 w-4" />
                Residences
              </Button>
              <Button
                variant={showOffice ? "default" : "outline"}
                size="sm"
                onClick={() => setShowOffice(!showOffice)}
                className="gap-2"
              >
                <MapPin className="h-4 w-4" />
                Office
              </Button>
            </div>
          </motion.div>

          {/* Search Results Counter */}
          {searchTerm && (
            <motion.div
              className="flex items-center justify-center"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Badge variant="secondary" className="gap-2">
                <Grid3X3 className="h-3 w-3" />
                {filteredBuildings.length} building{filteredBuildings.length !== 1 ? 's' : ''} found
              </Badge>
            </motion.div>
          )}

          {/* Enhanced Map Container */}
          <motion.div
            className="relative w-full h-[600px] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-50/80 to-blue-50/80 dark:from-slate-900/80 dark:to-blue-900/80 shadow-inner border border-border/30"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1200 700"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Interactive campus map of residence buildings and RRRA office"
          >
            <GridBackground />
            
            {/* Grid background */}
            <rect width="100%" height="100%" fill="url(#grid-minor)" />
            <rect width="100%" height="100%" fill="url(#grid-major)" />
            <rect width="100%" height="100%" fill="url(#vignette)" />
            
            {/* Pathway */}
            <PathwayLine
              fromBuilding={leBuilding}
              toBuilding={tcBuilding}
              isVisible={showPathway || false}
              shouldReduceMotion={shouldReduceMotion || false}
            />
            
            {/* Building markers */}
            {buildingsData.map((building) => {
              const isVisible = (building.isOffice ? showOffice : showResidences) && 
                             filteredBuildings.includes(building)
              const isHighlighted = !!(searchTerm && filteredBuildings.includes(building) && 
                                  filteredBuildings.length < buildingsData.length)
              
              return (
                <HoverCard key={building.id} openDelay={200} closeDelay={100}>
                  <HoverCardTrigger asChild>
                    <g>
                      <BuildingMarker
                        building={building}
                        isHovered={hoveredBuilding === building.id}
                        isVisible={isVisible}
                        isHighlighted={isHighlighted}
                        onHover={setHoveredBuilding}
                        onClick={handleBuildingClick}
                        shouldReduceMotion={shouldReduceMotion || false}
                      />
                    </g>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-80" side="top">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        {building.isOffice ? (
                          <MapPin className="h-5 w-5 text-primary" />
                        ) : (
                          <Building2 className="h-5 w-5 text-primary" />
                        )}
                        <h4 className="font-semibold text-lg">{building.fullName}</h4>
                      </div>
                      {building.isOffice ? (
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-sm">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span>RRRA Executive Offices & Student Services</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Visit for appointments with executives, student support, and residence services.
                          </p>
                          <Badge variant="default" className="text-xs">
                            RRRA Office
                          </Badge>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">
                            Click to explore {building.fullName} amenities, floor plans, and community information.
                          </p>
                          <Badge variant="outline" className="text-xs">
                            Residence Building
                          </Badge>
                        </div>
                      )}
                    </div>
                  </HoverCardContent>
                </HoverCard>
              )
            })}
          </svg>
          </motion.div>

          {/* Enhanced Controls */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-muted/30 rounded-2xl p-4 backdrop-blur-sm border border-border/30"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex flex-col sm:flex-row gap-3 items-center">
              <Button
                variant={showPathway ? "default" : "outline"}
                onClick={() => setShowPathway(!showPathway)}
                className="flex items-center gap-2 transition-all duration-300"
                size="sm"
              >
                <MapPin className="h-4 w-4" />
                {showPathway ? 'Hide Path' : 'Show Path to Office'}
              </Button>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="hidden sm:inline">•</span>
                <span>{buildingsData.filter(b => !b.isOffice).length} Residences</span>
                <span>•</span>
                <span>1 Office</span>
              </div>
            </div>
            
            <div className="text-xs text-muted-foreground/80 text-center sm:text-right">
              <div>Tab to navigate • Enter to select</div>
              <div className="hidden sm:block">Hover for quick info • Click for details</div>
            </div>
          </motion.div>

        {/* Legend */}
        <MapLegend
          showResidences={showResidences}
          showOffice={showOffice}
          onToggleResidences={() => setShowResidences(!showResidences)}
          onToggleOffice={() => setShowOffice(!showOffice)}
        />

        {/* Building details dialog */}
        <Dialog open={!!selectedBuilding} onOpenChange={() => setSelectedBuilding(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedBuilding?.isOffice ? (
                  <MapPin className="h-5 w-5 text-primary" />
                ) : (
                  <Building2 className="h-5 w-5 text-primary" />
                )}
                {selectedBuilding?.fullName}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {selectedBuilding?.isOffice ? (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    The RRRA office is located in Teraanga Commons and serves as the central hub for student services and residence administration.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-medium">Services Available:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Executive appointments</li>
                      <li>• Student support services</li>
                      <li>• Residence administration</li>
                      <li>• Community programming</li>
                    </ul>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="text-xs text-muted-foreground">
                      <strong>Office Hours:</strong> Monday-Friday 9AM-5PM
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    {selectedBuilding?.fullName} is one of the residence buildings in the Rideau River complex, providing comfortable living spaces for students.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-medium">Amenities:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Study lounges</li>
                      <li>• Common areas</li>
                      <li>• Laundry facilities</li>
                      <li>• Kitchen facilities</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
        </div>
      </div>
    </motion.div>
  )
}