"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Home, Eye, EyeOff, Route } from "lucide-react"

interface MapLegendProps {
  onTogglePathToOffice?: (show: boolean) => void
  onFocusOffice?: () => void
  showPathToOffice?: boolean
}

export function MapLegend({ 
  onTogglePathToOffice, 
  onFocusOffice, 
  showPathToOffice = false 
}: MapLegendProps) {
  const [showResidences, setShowResidences] = useState(true)
  const [showOffice, setShowOffice] = useState(true)

  return (
    <Card className="absolute bottom-4 left-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90 border-2 z-10">
      <CardContent className="p-4 space-y-3">
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Campus Map Legend
        </div>
        
        <div className="space-y-2">
          {/* Residence Buildings */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "#3B82F6" }}></div>
              <span className="text-sm text-foreground">Residence Buildings</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowResidences(!showResidences)}
              className="h-6 w-6 p-0"
              aria-label={`${showResidences ? 'Hide' : 'Show'} residence buildings`}
            >
              {showResidences ? (
                <Eye className="h-3 w-3" />
              ) : (
                <EyeOff className="h-3 w-3 text-muted-foreground" />
              )}
            </Button>
          </div>

          {/* RRRA Office */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-sm relative" style={{ backgroundColor: "#FF0000" }}>
                <div className="absolute inset-0 rounded-sm animate-pulse" style={{ backgroundColor: "#FF0000" }}></div>
              </div>
              <span className="text-sm text-foreground">RRRA Office</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowOffice(!showOffice)}
              className="h-6 w-6 p-0"
              aria-label={`${showOffice ? 'Hide' : 'Show'} RRRA office`}
            >
              {showOffice ? (
                <Eye className="h-3 w-3" />
              ) : (
                <EyeOff className="h-3 w-3 text-muted-foreground" />
              )}
            </Button>
          </div>
        </div>

        <div className="pt-2 border-t space-y-2">
          {/* Path to Office Toggle */}
          {onTogglePathToOffice && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onTogglePathToOffice(!showPathToOffice)}
              className="w-full justify-start text-xs"
            >
              <Route className="h-3 w-3 mr-2" />
              {showPathToOffice ? 'Hide' : 'Show'} path to office
            </Button>
          )}

          {/* Focus Office CTA */}
          {onFocusOffice && (
            <Button
              variant="default"
              size="sm"
              onClick={onFocusOffice}
              className="w-full justify-start text-xs bg-primary hover:bg-primary/90"
            >
              <Home className="h-3 w-3 mr-2" />
              RRRA Office
            </Button>
          )}
        </div>

        <div className="pt-2 border-t">
          <Badge variant="outline" className="text-xs bg-background/50">
            Interactive 3D Campus Map
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
