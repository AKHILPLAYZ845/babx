import { Button } from "./ui/button";
import { Minus, Square, X } from "lucide-react";

interface MenuBarProps {
  // Minimal props needed for simplified version
}

export function MenuBar({ }: MenuBarProps) {
  const handleMinimize = () => {
    // Minimize window functionality
    console.log('Window minimized');
  };

  const handleMaximize = () => {
    // Maximize window functionality
    console.log('Window maximized');
  };

  const handleClose = () => {
    // Close application functionality
    console.log('Application closed');
  };

  return (
    <div className="bg-card border-b border-border px-3 py-1 h-[40px] flex items-center justify-between relative z-[100]">
      {/* Left side - App Name */}
      <div className="flex items-center">
        <span className="text-sm font-medium text-foreground">BabXRec v2.1.0</span>
      </div>

      {/* Center - Empty for clean look */}
      <div className="flex-1"></div>
      
      {/* Right side - Window controls */}
      <div className="flex items-center gap-1">
        <button 
          className="w-6 h-6 hover:bg-accent rounded flex items-center justify-center transition-colors"
          onClick={handleMinimize}
        >
          <Minus className="w-3 h-3" />
        </button>
        <button 
          className="w-6 h-6 hover:bg-accent rounded flex items-center justify-center transition-colors"
          onClick={handleMaximize}
        >
          <Square className="w-2.5 h-2.5" />
        </button>
        <button 
          className="w-6 h-6 hover:bg-destructive hover:text-destructive-foreground rounded flex items-center justify-center transition-colors"
          onClick={handleClose}
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}