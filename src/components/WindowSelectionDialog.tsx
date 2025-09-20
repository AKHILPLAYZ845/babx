import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Monitor } from "lucide-react";

interface WindowInfo {
  id: string;
  title: string;
  processName: string;
  icon?: string;
}

interface WindowSelectionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (selectedWindow: WindowInfo, sourceName: string) => void;
}

export function WindowSelectionDialog({ isOpen, onClose, onConfirm }: WindowSelectionDialogProps) {
  const [windows, setWindows] = useState<WindowInfo[]>([]);
  const [selectedWindow, setSelectedWindow] = useState<WindowInfo | null>(null);
  const [sourceName, setSourceName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Mock window detection - in a real app this would use actual system APIs
  const detectWindows = async () => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockWindows: WindowInfo[] = [
      {
        id: "chrome-1",
        title: "Google Chrome - YouTube",
        processName: "chrome.exe"
      },
      {
        id: "vscode-1", 
        title: "Visual Studio Code - BabXRec",
        processName: "code.exe"
      },
      {
        id: "discord-1",
        title: "Discord",
        processName: "discord.exe"
      },
      {
        id: "notepad-1",
        title: "Notepad - Document.txt",
        processName: "notepad.exe"
      },
      {
        id: "explorer-1",
        title: "File Explorer - Documents",
        processName: "explorer.exe"
      },
      {
        id: "spotify-1",
        title: "Spotify",
        processName: "spotify.exe"
      }
    ];
    
    setWindows(mockWindows);
    setIsLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      detectWindows();
      setSelectedWindow(null);
      setSourceName("");
    }
  }, [isOpen]);

  const handleWindowSelect = (window: WindowInfo) => {
    setSelectedWindow(window);
    // Auto-generate source name from window title
    setSourceName(window.title.split(' - ')[0] || window.title);
  };

  const handleConfirm = () => {
    if (selectedWindow && sourceName.trim()) {
      onConfirm(selectedWindow, sourceName.trim());
      onClose();
    }
  };

  const handleRefresh = () => {
    detectWindows();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Select Window to Capture</DialogTitle>
          <DialogDescription>
            Choose a window from the list below to capture. The preview will start immediately after selection.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 min-h-0 space-y-4">
          <div className="flex items-center justify-between">
            <Label>Available Windows ({windows.length})</Label>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefresh}
              disabled={isLoading}
            >
              {isLoading ? "Detecting..." : "Refresh"}
            </Button>
          </div>
          
          <div className="border rounded-md max-h-64 overflow-y-auto space-y-2 p-2">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-sm text-muted-foreground">Detecting windows...</div>
              </div>
            ) : windows.length === 0 ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-sm text-muted-foreground">No windows detected</div>
              </div>
            ) : (
              windows.map((window) => (
                <Card
                  key={window.id}
                  className={`p-3 cursor-pointer transition-colors hover:bg-accent ${
                    selectedWindow?.id === window.id ? 'bg-primary/20 border-primary/50' : ''
                  }`}
                  onClick={() => handleWindowSelect(window)}
                >
                  <div className="flex items-center gap-3">
                    <Monitor className="w-4 h-4 text-muted-foreground" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{window.title}</div>
                      <div className="text-xs text-muted-foreground">{window.processName}</div>
                    </div>
                    {selectedWindow?.id === window.id && (
                      <div className="text-xs text-primary">Selected</div>
                    )}
                  </div>
                </Card>
              ))
            )}
          </div>
          
          {selectedWindow && (
            <div className="space-y-2">
              <Label htmlFor="source-name">Source Name</Label>
              <Input
                id="source-name"
                placeholder="Enter a name for this source..."
                value={sourceName}
                onChange={(e) => setSourceName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && selectedWindow && sourceName.trim()) {
                    handleConfirm();
                  }
                }}
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleConfirm}
            disabled={!selectedWindow || !sourceName.trim()}
          >
            Start Capture
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}