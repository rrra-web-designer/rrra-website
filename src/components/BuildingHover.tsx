"use client"

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Badge } from "@/components/ui/badge"
import { Building, MapPin, Users, Home } from "lucide-react"

interface BuildingData {
  id: string
  label: string
  name: string
  fullName: string
  pos: [number, number, number]
  color: string
  isOffice: boolean
  pulse?: boolean
}

interface BuildingHoverProps {
  building: BuildingData
  children: React.ReactNode
  open?: boolean
}

export function BuildingHover({ building, children, open }: BuildingHoverProps) {
  return (
    <HoverCard openDelay={200} closeDelay={100} open={open}>
      <HoverCardTrigger asChild>
        {children}
      </HoverCardTrigger>
      <HoverCardContent 
        className="w-80 z-50" 
        side="top"
        sideOffset={10}
        align="center"
      >
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            {building.isOffice ? (
              <Home className="h-5 w-5 text-primary" />
            ) : (
              <Building className="h-5 w-5 text-primary" />
            )}
            <h4 className="font-semibold text-lg">{building.fullName}</h4>
          </div>
          
          {building.isOffice ? (
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>232 Residence Commons, 1233 Colonel By Drive</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>RRRA Executive Offices & Student Services</span>
              </div>
              <div className="pt-2 border-t">
                <p className="text-sm text-muted-foreground">
                  Visit for appointments with executives, student support, and residence services.
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  <strong>Office Hours:</strong> Mon-Fri 10AM-4PM
                </p>
              </div>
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
}
