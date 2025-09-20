import React, { useState, useContext } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Plus, Minus, Eye, EyeOff, Monitor, RectangleHorizontal, AlertTriangle } from "lucide-react";
import { FlexiStudioContext } from "./FlexiStudioLayout";
import { WindowSelectionDialog } from "./WindowSelectionDialog";

interface Source {
  id: string;
  name: string;
  type: string;
  visible: boolean;
  windowId?: string;
  isCapturing?: boolean;
}

interface SourcesPanelProps {
  sources: Source[];
  setSources: React.Dispatch<React.SetStateAction<Source[]>>;
}

export function SourcesPanel({ sources, setSources }: SourcesPanelProps) {
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>("1");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showWindowDialog, setShowWindowDialog] = useState(false);
  const [showDesktopDialog, setShowDesktopDialog] = useState(false);
  const [desktopSourceName, setDesktopSourceName] = useState("");
  const isFlexiStudioMode = useContext(FlexiStudioContext);

  const sourceTypes = [
    { value: "window", label: "Window Capture", icon: RectangleHorizontal },
    { value: "desktop", label: "Desktop Capture", icon: Monitor },
  ];

  const handleAddSource = (type: string) => {
    if (type === "window") {
      setShowWindowDialog(true);
    } else if (type === "desktop") {
      setDesktopSourceName("");
      setShowDesktopDialog(true);
    }
    setShowAddDialog(false);
  };

  const handleWindowCapture = (windowInfo: any, sourceName: string) => {
    const newSource: Source = {
      id: Date.now().toString(),
      name: sourceName,
      type: "window",
      visible: true,
      windowId: windowInfo.id,
      isCapturing: true,
    };
    setSources(prev => [...prev, newSource]);
    setSelectedSourceId(newSource.id);
    setShowWindowDialog(false);
    
    // Start preview immediately
    console.log("Starting window capture preview for:", windowInfo.title);
  };

  const handleDesktopCapture = () => {
    if (desktopSourceName.trim()) {
      const newSource: Source = {
        id: Date.now().toString(),
        name: desktopSourceName.trim(),
        type: "desktop",
        visible: true,
        isCapturing: true,
      };
      setSources(prev => [...prev, newSource]);
      setSelectedSourceId(newSource.id);
      setShowDesktopDialog(false);
      setDesktopSourceName("");
      
      // Start preview immediately
      console.log("Starting desktop capture preview");
    }
  };

  const openAddDialog = () => {
    if (isFlexiStudioMode) return;
    setShowAddDialog(true);
  };

  const removeSelectedSource = () => {
    if (isFlexiStudioMode) return;
    if (selectedSourceId) {
      setSources(prev => prev.filter(source => source.id !== selectedSourceId));
      setSelectedSourceId(prev => {
        const remaining = sources.filter(source => source.id !== selectedSourceId);
        return remaining.length > 0 ? remaining[0].id : null;
      });
    }
  };

  const toggleSourceVisibility = (id: string) => {
    if (isFlexiStudioMode) return;
    setSources(prev => prev.map(source => 
      source.id === id ? { ...source, visible: !source.visible } : source
    ));
  };

  const getSourceIcon = (type: string) => {
    switch (type) {
      case "desktop":
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
            <path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7l-2 3v1h8v-1l-2-3h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM21 14H3V4h18v10z"/>
          </svg>
        );
      case "window":
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 19V5h14v14H5z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">Sources</CardTitle>
          <div className="flex gap-1">
            {isFlexiStudioMode ? (
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="relative">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="h-6 w-6 p-0 opacity-50 cursor-not-allowed"
                        onClick={() => {}}
                      >
                        <Plus className="h-2.5 w-2.5" />
                      </Button>
                      <AlertTriangle className="absolute -top-1 -right-1 w-3 h-3 text-yellow-400" />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="bg-yellow-500/20 border-yellow-500/40 text-yellow-200">
                    <p className="text-xs">Disabled in FlexiStudio Mode</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ) : (
              <Button 
                size="sm" 
                variant="outline" 
                className="h-6 w-6 p-0"
                onClick={openAddDialog}
              >
                <Plus className="h-2.5 w-2.5" />
              </Button>
            )}
            
            {isFlexiStudioMode ? (
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="relative">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="h-6 w-6 p-0 opacity-50 cursor-not-allowed"
                        onClick={() => {}}
                      >
                        <Minus className="h-2.5 w-2.5" />
                      </Button>
                      <AlertTriangle className="absolute -top-1 -right-1 w-3 h-3 text-yellow-400" />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="bg-yellow-500/20 border-yellow-500/40 text-yellow-200">
                    <p className="text-xs">Disabled in FlexiStudio Mode</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ) : (
              <Button 
                size="sm" 
                variant="outline" 
                className="h-6 w-6 p-0"
                onClick={removeSelectedSource}
                disabled={!selectedSourceId || sources.length === 0}
              >
                <Minus className="h-2.5 w-2.5" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-1 flex-1 min-h-0 mx-[0px] my-[-28px]">
        <div className="space-y-1 h-full overflow-y-auto sources-scrollable">
          {sources.map((source) => (
            <div
              key={source.id}
              className={`flex items-center gap-2 p-1.5 rounded-md cursor-pointer transition-colors ${
                selectedSourceId === source.id 
                  ? 'bg-primary/20 border border-primary/30' 
                  : 'bg-muted hover:bg-muted/80'
              }`}
              onClick={() => setSelectedSourceId(source.id)}
            >
              <Button
                size="sm"
                variant="ghost"
                className="h-5 w-5 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSourceVisibility(source.id);
                }}
              >
                {source.visible ? (
                  <Eye className="h-2.5 w-2.5" />
                ) : (
                  <EyeOff className="h-2.5 w-2.5 opacity-50" />
                )}
              </Button>
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {getSourceIcon(source.type)}
                <span className="text-xs truncate">{source.name}</span>
                {source.isCapturing && (
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      {/* Add Source Type Selection Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Source</DialogTitle>
            <DialogDescription>
              Select the type of source you want to add.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-4">
            {sourceTypes.map((type) => {
              const IconComponent = type.icon;
              return (
                <Button
                  key={type.value}
                  variant="outline"
                  className="justify-start h-auto p-4"
                  onClick={() => handleAddSource(type.value)}
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className="h-5 w-5" />
                    <div className="text-left">
                      <div className="font-medium">{type.label}</div>
                      <div className="text-xs text-muted-foreground">
                        {type.value === "window" 
                          ? "Capture a specific application window" 
                          : "Capture entire desktop or specific monitor"
                        }
                      </div>
                    </div>
                  </div>
                </Button>
              );
            })}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Window Selection Dialog */}
      <WindowSelectionDialog
        isOpen={showWindowDialog}
        onClose={() => setShowWindowDialog(false)}
        onConfirm={handleWindowCapture}
      />

      {/* Desktop Capture Dialog */}
      <Dialog open={showDesktopDialog} onOpenChange={setShowDesktopDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Desktop Capture</DialogTitle>
            <DialogDescription>
              Enter a name for this desktop capture source. Preview will start immediately.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="desktop-source-name">Source Name</Label>
              <Input
                id="desktop-source-name"
                placeholder="e.g., Desktop Screen, Main Monitor..."
                value={desktopSourceName}
                onChange={(e) => setDesktopSourceName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && desktopSourceName.trim()) {
                    handleDesktopCapture();
                  }
                }}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDesktopDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleDesktopCapture}
              disabled={!desktopSourceName.trim()}
            >
              Start Capture
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}