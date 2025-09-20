import { useState } from "react";
import { MenuBar } from "./components/MenuBar";
import { PreviewArea } from "./components/PreviewArea";
import { MicrophonePanel } from "./components/MicrophonePanel";
import { SourcesPanel } from "./components/SourcesPanel";
import { RecordingSettingsPanel } from "./components/RecordingSettingsPanel";
import { AudioMixer } from "./components/AudioMixer";
import { ControlsPanel } from "./components/ControlsPanel";
import { StatusBar } from "./components/StatusBar";
import { Toaster } from "./components/ui/sonner";

interface Source {
  id: string;
  name: string;
  type: string;
  visible: boolean;
  windowId?: string;
  isCapturing?: boolean;
}

export default function App() {
  const [isPreviewFullscreen, setIsPreviewFullscreen] = useState(false);
  const [sources, setSources] = useState<Source[]>([
    { id: "1", name: "Desktop Screen", type: "desktop", visible: true, isCapturing: true },
  ]);

  // Simplified recording state
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="h-screen flex flex-col text-foreground overflow-hidden relative" style={{background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3a 25%, #2d1b69 50%, #1a1a3a 75%, #0f0f23 100%)'}}>
      {/* Custom Menu Bar */}
      <MenuBar />
      
      {/* Fullscreen Preview Overlay */}
      {isPreviewFullscreen && (
        <div 
          className="fullscreen-overlay absolute inset-0 z-50 p-[2.5%] pt-[calc(2.5%+40px)]"
          style={{
            background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3a 25%, #2d1b69 50%, #1a1a3a 75%, #0f0f23 100%)'
          }}
        >
          <PreviewArea 
            isFullscreen={true} 
            onFullscreenToggle={setIsPreviewFullscreen} 
          />
        </div>
      )}
      
      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col gap-3 p-3 min-h-0 transition-all duration-300 ${isPreviewFullscreen ? 'opacity-10 pointer-events-none blur-sm' : 'opacity-100 pointer-events-auto'}`}>
        {/* Preview Area */}
        <div className="flex justify-center pb-3">
          <div className="w-full max-w-5xl">
            <PreviewArea 
              isFullscreen={false} 
              onFullscreenToggle={setIsPreviewFullscreen} 
            />
          </div>
        </div>
        
        {/* Bottom Panel Row */}
        <div className="flex-1 flex gap-3 min-h-0">
          {/* Controls Panel */}
          <div className="flex-1 min-w-0">
            <ControlsPanel 
              sources={sources} 
              isRecording={isRecording}
              onRecordingStateChange={setIsRecording}
            />
          </div>
          
          {/* Sources Panel */}
          <div className="flex-1 min-w-0">
            <SourcesPanel sources={sources} setSources={setSources} />
          </div>
          
          {/* Recording Settings Panel */}
          <div className="flex-1 min-w-0">
            <RecordingSettingsPanel />
          </div>
          
          {/* Audio Mixer */}
          <div className="flex-1 min-w-0">
            <AudioMixer />
          </div>
          
          {/* Microphone Panel */}
          <div className="flex-1 min-w-0">
            <MicrophonePanel />
          </div>
        </div>
      </div>
      
      {/* Status Bar */}
      <StatusBar />

      {/* Toast Notifications */}
      <Toaster 
        position="top-right" 
        richColors 
        theme="dark"
        toastOptions={{
          style: {
            background: 'rgba(15, 15, 35, 0.98)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            color: '#e0e7ff'
          }
        }}
      />
    </div>
  );
}