import React, { useState, useContext } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { 
  Circle, 
  Square, 
  Pause,
  VolumeX,
  Volume2,
  AlertTriangle
} from "lucide-react";
import { FlexiStudioContext } from "./FlexiStudioLayout";

interface Source {
  id: string;
  name: string;
  type: string;
  visible: boolean;
}

interface ControlsPanelProps {
  sources: Source[];
  isRecording?: boolean;
  onRecordingStateChange?: (isRecording: boolean) => void;
}

export function ControlsPanel({ sources, isRecording: externalIsRecording, onRecordingStateChange }: ControlsPanelProps) {
  const [internalIsRecording, setInternalIsRecording] = useState(false);
  const isRecording = externalIsRecording !== undefined ? externalIsRecording : internalIsRecording;
  const [isPaused, setIsPaused] = useState(false);
  const [allAudioEnabled, setAllAudioEnabled] = useState(true);
  const [showAudioWarning, setShowAudioWarning] = useState(false);
  const [showNoSourcesError, setShowNoSourcesError] = useState(false);
  const isFlexiStudioMode = useContext(FlexiStudioContext);

  const handleStartRecording = () => {
    if (isFlexiStudioMode) return; // Prevent recording in FlexiStudio mode
    
    // Check if there are any sources
    if (sources.length === 0) {
      setShowNoSourcesError(true);
      return;
    }
    
    const newState = true;
    if (onRecordingStateChange) {
      onRecordingStateChange(newState);
    } else {
      setInternalIsRecording(newState);
    }
    setIsPaused(false);
  };

  const handleStopRecording = () => {
    if (isFlexiStudioMode) return; // Prevent stopping in FlexiStudio mode
    
    const newState = false;
    if (onRecordingStateChange) {
      onRecordingStateChange(newState);
    } else {
      setInternalIsRecording(newState);
    }
    setIsPaused(false);
  };

  const handlePauseRecording = () => {
    if (isFlexiStudioMode) return; // Prevent pausing in FlexiStudio mode
    
    if (isRecording) {
      setIsPaused(!isPaused);
    }
  };

  const handleAllAudioToggle = () => {
    if (allAudioEnabled) {
      // Show warning when turning off audio
      setShowAudioWarning(true);
    } else {
      // Turn audio back on without warning
      setAllAudioEnabled(true);
    }
  };

  const confirmDisableAudio = () => {
    setAllAudioEnabled(false);
    setShowAudioWarning(false);
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Controls</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 h-full flex flex-col mx-[0px] my-[-28px]">
        <Button 
          className="w-full text-sm h-8 bg-green-600 hover:bg-green-700"
          onClick={handleStartRecording}
          disabled={isRecording}
        >
          <Circle className="mr-1 h-3 w-3" />
          Start Recording
        </Button>
        
        <Button 
          className="w-full text-sm h-8 bg-red-600 hover:bg-red-700"
          onClick={handleStopRecording}
          disabled={!isRecording}
        >
          <Square className="mr-1 h-3 w-3" />
          Stop Recording
        </Button>
        
        <Button 
          variant="outline"
          className="w-full text-sm h-8"
          onClick={handlePauseRecording}
          disabled={!isRecording}
        >
          <Pause className="mr-1 h-3 w-3" />
          {isPaused ? 'Resume Recording' : 'Pause Recording'}
        </Button>
        
        <div className="flex-1"></div>
        
        <Button 
          variant={allAudioEnabled ? "default" : "destructive"}
          className="w-full text-sm h-8 mx-[0px] my-[22px]"
          onClick={handleAllAudioToggle}
        >
          {allAudioEnabled ? (
            <>
              <Volume2 className="mr-1 h-3 w-3" />
              All Audio : On
            </>
          ) : (
            <>
              <VolumeX className="mr-1 h-3 w-3" />
              All Audio : Off
            </>
          )}
        </Button>
      </CardContent>

      {/* Audio Warning Dialog */}
      <AlertDialog open={showAudioWarning} onOpenChange={setShowAudioWarning}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Disable All Audio?</AlertDialogTitle>
            <AlertDialogDescription>
              Warning: Turning off All Audio will disable both input and output sounds. Only the screen will be recorded. Do you want to continue?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDisableAudio} className="bg-destructive hover:bg-destructive/90">
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* No Sources Error Dialog */}
      <AlertDialog open={showNoSourcesError} onOpenChange={setShowNoSourcesError}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Error: No sources found</AlertDialogTitle>
            <AlertDialogDescription>
              Please add at least one source before starting the recording. Use the + button in the Sources panel to add a source.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowNoSourcesError(false)}>
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}