import { useRef, useState, useEffect } from 'react';
import { useDrag } from 'react-dnd';
import { Resizable } from 're-resizable';
import { GripVertical } from 'lucide-react';

interface DraggableResizableProps {
  id: string;
  children: React.ReactNode;
  initialPosition?: { x: number; y: number };
  initialSize?: { width: number; height: number };
  onPositionChange?: (id: string, x: number, y: number) => void;
  onSizeChange?: (id: string, width: number, height: number) => void;
  onDragStart?: (id: string) => void;
  onDragEnd?: (id: string) => void;
  disabled?: boolean;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
}

export function DraggableResizable({
  id,
  children,
  initialPosition = { x: 0, y: 0 },
  initialSize = { width: 300, height: 200 },
  onPositionChange,
  onSizeChange,
  onDragStart,
  onDragEnd,
  disabled = false,
  minWidth = 200,
  minHeight = 150,
  maxWidth,
  maxHeight,
}: DraggableResizableProps) {
  const [position, setPosition] = useState(initialPosition);
  const [size, setSize] = useState(initialSize);
  const [isDragging, setIsDragging] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  const [{ isDragging: dragMonitorIsDragging }, dragRef, preview] = useDrag({
    type: 'component',
    item: { id, type: 'component' },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: !disabled,
  });

  useEffect(() => {
    setIsDragging(dragMonitorIsDragging);
  }, [dragMonitorIsDragging]);

  const handleDrag = (e: React.MouseEvent) => {
    if (disabled) return;
    
    onDragStart?.(id);
    
    const rect = elementRef.current?.getBoundingClientRect();
    if (!rect) return;

    const startX = e.clientX - rect.left;
    const startY = e.clientY - rect.top;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const newX = Math.max(0, moveEvent.clientX - startX);
      const newY = Math.max(0, moveEvent.clientY - startY);
      
      setPosition({ x: newX, y: newY });
      onPositionChange?.(id, newX, newY);
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      setIsDragging(false);
      onDragEnd?.(id);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    setIsDragging(true);
  };

  if (disabled) {
    return <div>{children}</div>;
  }

  return (
    <div
      ref={preview}
      style={{
        position: 'absolute',
        left: position.x,
        top: position.y,
        zIndex: isDragging ? 1000 : 1,
        opacity: isDragging ? 0.8 : 1,
      }}
      className="select-none"
    >
      <Resizable
        size={{ width: size.width, height: size.height }}
        onResizeStop={(e, direction, ref, d) => {
          const newWidth = size.width + d.width;
          const newHeight = size.height + d.height;
          setSize({ width: newWidth, height: newHeight });
          onSizeChange?.(id, newWidth, newHeight);
        }}
        minWidth={minWidth}
        minHeight={minHeight}
        maxWidth={maxWidth}
        maxHeight={maxHeight}
        enable={{
          top: true,
          right: true,
          bottom: true,
          left: true,
          topRight: true,
          bottomRight: true,
          bottomLeft: true,
          topLeft: true,
        }}
        handleStyles={{
          top: { 
            backgroundColor: 'rgba(139, 92, 246, 0.6)', 
            height: '6px',
            cursor: 'ns-resize',
            borderRadius: '3px'
          },
          right: { 
            backgroundColor: 'rgba(139, 92, 246, 0.6)', 
            width: '6px',
            cursor: 'ew-resize',
            borderRadius: '3px'
          },
          bottom: { 
            backgroundColor: 'rgba(139, 92, 246, 0.6)', 
            height: '6px',
            cursor: 'ns-resize',
            borderRadius: '3px'
          },
          left: { 
            backgroundColor: 'rgba(139, 92, 246, 0.6)', 
            width: '6px',
            cursor: 'ew-resize',
            borderRadius: '3px'
          },
          topRight: { 
            backgroundColor: 'rgba(139, 92, 246, 0.8)', 
            width: '10px', 
            height: '10px',
            cursor: 'ne-resize',
            borderRadius: '5px',
            border: '1px solid rgba(139, 92, 246, 0.4)'
          },
          bottomRight: { 
            backgroundColor: 'rgba(139, 92, 246, 0.8)', 
            width: '10px', 
            height: '10px',
            cursor: 'se-resize',
            borderRadius: '5px',
            border: '1px solid rgba(139, 92, 246, 0.4)'
          },
          bottomLeft: { 
            backgroundColor: 'rgba(139, 92, 246, 0.8)', 
            width: '10px', 
            height: '10px',
            cursor: 'sw-resize',
            borderRadius: '5px',
            border: '1px solid rgba(139, 92, 246, 0.4)'
          },
          topLeft: { 
            backgroundColor: 'rgba(139, 92, 246, 0.8)', 
            width: '10px', 
            height: '10px',
            cursor: 'nw-resize',
            borderRadius: '5px',
            border: '1px solid rgba(139, 92, 246, 0.4)'
          },
        }}
        className="border-2 border-primary/50 rounded-lg overflow-hidden backdrop-blur-sm transition-all duration-200"
        style={{
          background: 'rgba(15, 15, 35, 0.95)',
          boxShadow: isDragging 
            ? '0 0 30px rgba(139, 92, 246, 0.4), 0 8px 25px rgba(0, 0, 0, 0.3)' 
            : '0 0 20px rgba(139, 92, 246, 0.2)',
          transform: isDragging ? 'scale(1.02)' : 'scale(1)',
        }}
      >
        {/* Drag Handle */}
        <div
          ref={dragRef}
          onMouseDown={handleDrag}
          className="absolute top-1 left-1 w-6 h-6 cursor-move z-10 flex items-center justify-center hover:bg-primary/20 rounded transition-colors"
          style={{ 
            background: isDragging ? 'rgba(139, 92, 246, 0.3)' : 'rgba(139, 92, 246, 0.1)' 
          }}
        >
          <GripVertical className="w-3 h-3 text-primary/70" />
        </div>
        
        {/* Content */}
        <div className="w-full h-full p-1" ref={elementRef}>
          {children}
        </div>
      </Resizable>
    </div>
  );
}