import { useState } from "react";
import { Maximize, Minimize } from "lucide-react";
import { AspectRatio } from "./ui/aspect-ratio";

interface PreviewAreaProps {
  isFullscreen?: boolean;
  onFullscreenToggle?: (isFullscreen: boolean) => void;
}

export function PreviewArea({ isFullscreen = false, onFullscreenToggle }: PreviewAreaProps) {
  const handleFullscreenToggle = () => {
    onFullscreenToggle?.(!isFullscreen);
  };

  const containerStyles = isFullscreen 
    ? {
        boxShadow: '0 0 50px rgba(139, 92, 246, 0.3), 0 0 100px rgba(139, 92, 246, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
      }
    : {
        boxShadow: '0 0 30px rgba(139, 92, 246, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
      };

  // For fullscreen mode, we need to handle aspect ratio differently
  if (isFullscreen) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div 
          className="bg-card border border-border shadow-sm rounded-lg overflow-hidden transition-all duration-300 fullscreen-preview w-full max-w-[90vw]" 
          style={containerStyles}
        >
          {/* Maintain 16:9 aspect ratio even in fullscreen */}
          <AspectRatio ratio={16 / 9} className="w-full">
            <div className="w-full h-full flex flex-col">
              {/* Preview toolbar */}
              <div className="bg-muted/50 border-b border-border px-3 py-1.5 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs">
                  <span>Preview</span>
                  <span className="text-muted-foreground">1920x1080 • 60fps</span>
                </div>
                <div className="flex items-center justify-end">
                  <button 
                    onClick={handleFullscreenToggle}
                    className="text-xs hover:text-foreground text-muted-foreground transition-colors flex items-center gap-1 px-2 py-1 rounded hover:bg-muted/20"
                  >
                    <Minimize className="w-3 h-3" />
                    Back to Normal
                  </button>
                </div>
              </div>
              
              {/* Main preview area */}
              <div className="flex-1 bg-black flex items-center justify-center relative">
                <div className="text-white/70 text-center">
                  <div className="mb-3">
                    <div className="w-32 h-32 mx-auto rounded-full bg-white/10 flex items-center justify-center">
                      <svg className="w-16 h-16 fill-current" viewBox="0 0 24 24">
                        <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
                      </svg>
                    </div>
                  </div>
                  <p className="text-2xl">No sources active</p>
                  <p className="opacity-75 mt-1 text-lg">Add a source to begin recording</p>
                </div>
                
                {/* Recording indicator */}
                <div className="absolute top-4 left-4 flex items-center gap-2 text-red-500 scale-125">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="font-medium text-base">REC</span>
                </div>
                
                {/* Preview controls */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 scale-110">
                  <button className="bg-black/50 hover:bg-black/70 text-white rounded-md transition-colors p-3 text-sm">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
                    </svg>
                  </button>
                  <button className="bg-black/50 hover:bg-black/70 text-white rounded-md transition-colors p-3 text-sm">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </AspectRatio>
        </div>
      </div>
    );
  }

  // For normal layouts, enforce 16:9 aspect ratio
  return (
    <div className="w-full h-full">
      {/* Container that enforces 16:9 aspect ratio */}
      <AspectRatio ratio={16 / 9} className="w-full">
        <div 
          className="bg-card border border-border shadow-sm rounded-lg overflow-hidden h-full flex flex-col transition-all duration-300" 
          style={containerStyles}
        >
          {/* Preview toolbar */}
          <div className="bg-muted/50 border-b border-border px-3 py-1.5 flex items-center justify-between flex-shrink-0 my-[3px] px-[12px] py-[-22px] mx-[0px]">
            <div className="flex items-center gap-4 text-xs">
              <span>Preview</span>
              <span className="text-muted-foreground">1920x1080 • 60fps</span>
            </div>
            <div className="flex items-center justify-end">
              <button 
                onClick={handleFullscreenToggle}
                className="text-xs hover:text-foreground text-muted-foreground transition-colors flex items-center gap-1 px-2 py-1 rounded hover:bg-muted/20"
              >
                <Maximize className="w-3 h-3" />
                Full Screen
              </button>
            </div>
          </div>
          
          {/* Main preview area */}
          <div className="flex-1 bg-black flex items-center justify-center relative min-h-0">
            <div className="text-white/70 text-center">
              <div className="mb-3">
                <div className="w-20 h-20 mx-auto rounded-full bg-white/10 flex items-center justify-center">
                  <svg className="w-10 h-10 fill-current" viewBox="0 0 24 24">
                    <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
                  </svg>
                </div>
              </div>
              <p className="text-lg">No sources active</p>
              <p className="opacity-75 mt-1 text-sm">Add a source to begin recording</p>
            </div>
            
            {/* Recording indicator */}
            <div className="absolute top-4 left-4 flex items-center gap-2 text-red-500">
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>
              <span className="font-medium text-sm">REC</span>
            </div>
            
            {/* Preview controls */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <button className="bg-black/50 hover:bg-black/70 text-white rounded-md transition-colors p-2 text-xs">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
                </svg>
              </button>
              <button className="bg-black/50 hover:bg-black/70 text-white rounded-md transition-colors p-2 text-xs">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </AspectRatio>
    </div>
  );
}