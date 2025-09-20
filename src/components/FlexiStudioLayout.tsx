import React, { useState, useCallback, useRef } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DraggableResizable } from './DraggableResizable';
import { PreviewArea } from './PreviewArea';
import { ControlsPanel } from './ControlsPanel';
import { SourcesPanel } from './SourcesPanel';
import { AudioMixer } from './AudioMixer';
import { MicrophonePanel } from './MicrophonePanel';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Save, RotateCcw, Grid, Layout, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Source {
  id: string;
  name: string;
  type: string;
  visible: boolean;
}

interface ComponentLayout {
  id: string;
  component: 'preview' | 'controls' | 'sources' | 'audio' | 'microphone';
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
}

interface FlexiStudioLayoutProps {
  sources: Source[];
  setSources: React.Dispatch<React.SetStateAction<Source[]>>;
  appState: any;
  setAppState: any;
  onSaveLayout: (layout: ComponentLayout[]) => void;
  onLoadLayout: () => void;
  onResetLayout: () => void;
  onExitFlexiStudio: () => void;
}

// Default FlexiStudio layout - always start from this when entering FlexiStudio mode
const getDefaultFlexiStudioLayout = (): ComponentLayout[] => [
  { id: 'preview', component: 'preview', x: 300, y: 40, width: 800, height: 450, zIndex: 1 },
  { id: 'controls', component: 'controls', x: 50, y: 520, width: 200, height: 280, zIndex: 1 },
  { id: 'sources', component: 'sources', x: 270, y: 520, width: 320, height: 280, zIndex: 1 },
  { id: 'audio', component: 'audio', x: 610, y: 520, width: 250, height: 280, zIndex: 1 },
  { id: 'microphone', component: 'microphone', x: 880, y: 520, width: 200, height: 280, zIndex: 1 },
];

// FlexiStudio Mode Context for components to know they're in edit mode
export const FlexiStudioContext = React.createContext(false);

export function FlexiStudioLayout({
  sources,
  setSources,
  appState,
  setAppState,
  onSaveLayout,
  onLoadLayout,
  onResetLayout,
  onExitFlexiStudio,
}: FlexiStudioLayoutProps) {
  // Always start with default layout when entering FlexiStudio mode
  const [layout, setLayout] = useState<ComponentLayout[]>(() => getDefaultFlexiStudioLayout());
  const [showGrid, setShowGrid] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [snapGuides, setSnapGuides] = useState<{ x: number[], y: number[] }>({ x: [], y: [] });
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Snap tolerance in pixels
  const SNAP_THRESHOLD = 10;
  
  // Reset to default layout whenever FlexiStudio mode is activated
  React.useEffect(() => {
    if (appState.flexiStudioMode) {
      setLayout(getDefaultFlexiStudioLayout());
    }
  }, [appState.flexiStudioMode]);

  // Calculate snap guides based on other elements
  const calculateSnapGuides = useCallback((draggedId: string) => {
    const otherElements = layout.filter(item => item.id !== draggedId);
    const xPositions: number[] = [];
    const yPositions: number[] = [];
    
    // Add grid snapping points
    for (let i = 0; i <= 2000; i += 20) {
      xPositions.push(i);
      yPositions.push(i);
    }
    
    // Add positions from other elements
    otherElements.forEach(item => {
      xPositions.push(item.x, item.x + item.width);
      yPositions.push(item.y, item.y + item.height);
    });
    
    return { x: [...new Set(xPositions)], y: [...new Set(yPositions)] };
  }, [layout]);
  
  // Apply snapping to position
  const applySnapping = useCallback((x: number, y: number, guides: { x: number[], y: number[] }) => {
    let snappedX = x;
    let snappedY = y;
    
    // Find closest snap points
    const closestX = guides.x.find(snapX => Math.abs(snapX - x) <= SNAP_THRESHOLD);
    const closestY = guides.y.find(snapY => Math.abs(snapY - y) <= SNAP_THRESHOLD);
    
    if (closestX !== undefined) snappedX = closestX;
    if (closestY !== undefined) snappedY = closestY;
    
    return { x: snappedX, y: snappedY };
  }, []);

  const handlePositionChange = useCallback((id: string, x: number, y: number) => {
    if (isDragging) {
      const guides = calculateSnapGuides(id);
      const snapped = applySnapping(x, y, guides);
      setSnapGuides(guides);
      
      setLayout(prev => 
        prev.map(item => 
          item.id === id ? { ...item, x: snapped.x, y: snapped.y } : item
        )
      );
    } else {
      setLayout(prev => 
        prev.map(item => 
          item.id === id ? { ...item, x, y } : item
        )
      );
    }
  }, [isDragging, calculateSnapGuides, applySnapping]);

  const handleSizeChange = useCallback((id: string, width: number, height: number) => {
    setLayout(prev => 
      prev.map(item => 
        item.id === id ? { ...item, width, height } : item
      )
    );
  }, []);
  
  const handleDragStart = useCallback((id: string) => {
    setIsDragging(true);
  }, []);
  
  const handleDragEnd = useCallback((id: string) => {
    setIsDragging(false);
    setSnapGuides({ x: [], y: [] });
  }, []);

  const handleSaveLayout = () => {
    // Save the current layout and immediately exit FlexiStudio mode
    onSaveLayout(layout);
    toast.success('Layout saved successfully! Returning to normal operation.');
  };

  const handleResetLayout = () => {
    setLayout(getDefaultFlexiStudioLayout());
    onResetLayout();
    toast.info('Layout reset to default positions');
  };

  const getLayoutItem = (component: string) => {
    return layout.find(item => item.component === component) || getDefaultFlexiStudioLayout().find(item => item.component === component)!;
  };

  return (
    <FlexiStudioContext.Provider value={true}>
      <DndProvider backend={HTML5Backend}>
        <div ref={containerRef} className="relative w-full h-full overflow-hidden">
        {/* FlexiStudio Controls */}
        <div className="absolute top-4 right-4 z-50 flex gap-2">
          <Button
            size="sm"
            variant={showGrid ? "default" : "outline"}
            onClick={() => setShowGrid(!showGrid)}
            className="h-8 px-3"
          >
            <Grid className="w-3 h-3 mr-1" />
            Grid
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleResetLayout}
            className="h-8 px-3"
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            Reset
          </Button>
          <Button
            size="sm"
            onClick={handleSaveLayout}
            className="h-8 px-3 bg-green-600 hover:bg-green-700"
          >
            <Save className="w-3 h-3 mr-1" />
            Save & Exit
          </Button>
        </div>

        {/* Enhanced Grid Overlay with Snapping Guides */}
        {showGrid && (
          <div 
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(139, 92, 246, 0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(139, 92, 246, 0.2) 1px, transparent 1px),
                linear-gradient(rgba(34, 197, 94, 0.15) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34, 197, 94, 0.15) 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px, 20px 20px, 100px 100px, 100px 100px'
            }}
          />
        )}

        {/* FlexiStudio Mode Indicator */}
        <div className="absolute top-4 left-4 z-50 bg-card/60 border border-orange-400/60 rounded-lg px-3 py-2 backdrop-blur-md shadow-lg shadow-orange-500/10">
          <div className="flex items-center gap-2">
            <Layout className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-200">FlexiStudio Mode</span>
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
          </div>
          <div className="text-xs text-orange-300/80 mt-1">
            Drag to move • Resize using handles
          </div>
        </div>
        
        {/* Dynamic Snap Guides */}
        {isDragging && snapGuides.x.length > 0 && (
          <div className="absolute inset-0 pointer-events-none z-20">
            {snapGuides.x.map((x, i) => (
              <div
                key={`x-${i}`}
                className="absolute top-0 bottom-0 w-px bg-cyan-400/60"
                style={{ left: x }}
              />
            ))}
            {snapGuides.y.map((y, i) => (
              <div
                key={`y-${i}`}
                className="absolute left-0 right-0 h-px bg-cyan-400/60"
                style={{ top: y }}
              />
            ))}
          </div>
        )}

        {/* Draggable Components with Context-Based Interaction Disabling */}
        <DraggableResizable
          id="preview"
          initialPosition={{ x: getLayoutItem('preview').x, y: getLayoutItem('preview').y }}
          initialSize={{ width: getLayoutItem('preview').width, height: getLayoutItem('preview').height }}
          onPositionChange={handlePositionChange}
          onSizeChange={handleSizeChange}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          minWidth={400}
          minHeight={225}
        >
          <PreviewArea 
            isFullscreen={false} 
            onFullscreenToggle={() => {}} 
          />
        </DraggableResizable>

        <DraggableResizable
          id="controls"
          initialPosition={{ x: getLayoutItem('controls').x, y: getLayoutItem('controls').y }}
          initialSize={{ width: getLayoutItem('controls').width, height: getLayoutItem('controls').height }}
          onPositionChange={handlePositionChange}
          onSizeChange={handleSizeChange}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          minWidth={180}
          minHeight={200}
        >
          <ControlsPanel 
            sources={sources}
            isRecording={false}
            onRecordingStateChange={() => {}}
          />
        </DraggableResizable>

        <DraggableResizable
          id="sources"
          initialPosition={{ x: getLayoutItem('sources').x, y: getLayoutItem('sources').y }}
          initialSize={{ width: getLayoutItem('sources').width, height: getLayoutItem('sources').height }}
          onPositionChange={handlePositionChange}
          onSizeChange={handleSizeChange}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          minWidth={250}
          minHeight={200}
        >
          <SourcesPanel sources={sources} setSources={setSources} />
        </DraggableResizable>

        <DraggableResizable
          id="audio"
          initialPosition={{ x: getLayoutItem('audio').x, y: getLayoutItem('audio').y }}
          initialSize={{ width: getLayoutItem('audio').width, height: getLayoutItem('audio').height }}
          onPositionChange={handlePositionChange}
          onSizeChange={handleSizeChange}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          minWidth={220}
          minHeight={180}
        >
          <AudioMixer />
        </DraggableResizable>

        <DraggableResizable
          id="microphone"
          initialPosition={{ x: getLayoutItem('microphone').x, y: getLayoutItem('microphone').y }}
          initialSize={{ width: getLayoutItem('microphone').width, height: getLayoutItem('microphone').height }}
          onPositionChange={handlePositionChange}
          onSizeChange={handleSizeChange}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          minWidth={180}
          minHeight={150}
        >
          <MicrophonePanel />
        </DraggableResizable>
        </div>
      </DndProvider>
    </FlexiStudioContext.Provider>
  );
}