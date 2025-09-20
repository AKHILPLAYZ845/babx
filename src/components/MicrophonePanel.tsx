import React, { useState, useEffect, useContext } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Mic, MicOff, Wifi, AlertTriangle } from "lucide-react";
import { FlexiStudioContext } from "./FlexiStudioLayout";

export function MicrophonePanel() {
  const [isDetecting, setIsDetecting] = useState(false);
  const [microphoneDevice, setMicrophoneDevice] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isFlexiStudioMode = useContext(FlexiStudioContext);

  const detectMicrophone = async () => {
    if (isFlexiStudioMode) return; // Prevent detection in FlexiStudio mode
    
    setIsDetecting(true);
    setError(null);
    
    try {
      // Request microphone permissions and get devices
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const devices = await navigator.mediaDevices.enumerateDevices();
      
      // Find audio input devices
      const audioInputs = devices.filter(device => device.kind === 'audioinput');
      
      if (audioInputs.length > 0) {
        // Get the default microphone (first one or the one being used)
        const defaultMic = audioInputs.find(device => device.deviceId === 'default') || audioInputs[0];
        setMicrophoneDevice(defaultMic.label || 'Default Microphone');
        setIsConnected(true);
      } else {
        setError('No microphone devices found');
      }
      
      // Stop the stream
      stream.getTracks().forEach(track => track.stop());
    } catch (err) {
      setError('Failed to access microphone. Please check permissions.');
      setIsConnected(false);
    }
    
    setIsDetecting(false);
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Microphone</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 mx-[0px] my-[-28px]">
        {isFlexiStudioMode ? (
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="relative w-full">
                  <Button 
                    disabled
                    className="w-full text-xs h-8 opacity-50 cursor-not-allowed"
                    variant="outline"
                  >
                    <Mic className="mr-1 h-3 w-3" />
                    Detect Device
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
            onClick={detectMicrophone}
            disabled={isDetecting}
            className="w-full text-xs h-8"
            variant="outline"
          >
            {isDetecting ? (
              <>
                <Wifi className="mr-1 h-3 w-3 animate-pulse" />
                Detecting...
              </>
            ) : (
              <>
                <Mic className="mr-1 h-3 w-3" />
                Detect Device
              </>
            )}
          </Button>
        )}
        
        {microphoneDevice && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {isConnected ? (
                <Mic className="h-3 w-3 text-green-500" />
              ) : (
                <MicOff className="h-3 w-3 text-red-500" />
              )}
              <span className="text-xs text-muted-foreground">Device:</span>
            </div>
            <Badge variant="outline" className="w-full justify-center text-xs p-1">
              {microphoneDevice}
            </Badge>
          </div>
        )}
        
        {error && (
          <div className="text-xs text-destructive bg-destructive/10 p-2 rounded">
            {error}
          </div>
        )}
        
        {!microphoneDevice && !error && !isDetecting && (
          <div className="text-xs text-muted-foreground text-center p-2">
            Click to detect your microphone
          </div>
        )}
      </CardContent>
    </Card>
  );
}