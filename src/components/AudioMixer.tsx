import React, { useState, useEffect, useContext } from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Slider } from "./ui/slider";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Volume2, VolumeX, Mic, MicOff, AlertTriangle } from "lucide-react";
import { FlexiStudioContext } from "./FlexiStudioLayout";

export function AudioMixer() {
  const isFlexiStudioMode = useContext(FlexiStudioContext);
  const [audioSources, setAudioSources] = useState([
    {
      name: "Desktop Audio",
      volume: [75],
      muted: false,
      type: "desktop",
      dbLevel: -12,
    },
    {
      name: "Microphone",
      volume: [60],
      muted: false,
      type: "mic",
      dbLevel: -18,
    },
  ]);

  // Simulate real-time dB level changes
  useEffect(() => {
    const interval = setInterval(() => {
      setAudioSources((prev) =>
        prev.map((source) => ({
          ...source,
          dbLevel: source.muted ? -60 : Math.random() * -40 + 5, // Random dB between -35 and 5
        })),
      );
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const getAudioIcon = (type: string, muted: boolean) => {
    if (type === "mic") {
      return muted ? (
        <MicOff className="h-2.5 w-2.5" />
      ) : (
        <Mic className="h-2.5 w-2.5" />
      );
    }
    return muted ? (
      <VolumeX className="h-2.5 w-2.5" />
    ) : (
      <Volume2 className="h-2.5 w-2.5" />
    );
  };

  const toggleMute = (index: number) => {
    if (isFlexiStudioMode) return; // Prevent muting in FlexiStudio mode
    
    setAudioSources((prev) =>
      prev.map((source, i) =>
        i === index
          ? { ...source, muted: !source.muted }
          : source,
      ),
    );
  };

  const updateVolume = (index: number, newVolume: number[]) => {
    if (isFlexiStudioMode) return; // Prevent volume changes in FlexiStudio mode
    
    setAudioSources((prev) =>
      prev.map((source, i) =>
        i === index ? { ...source, volume: newVolume } : source,
      ),
    );
  };

  const getDbLevelColor = (db: number) => {
    if (db > -6) return "bg-red-500"; // Red zone (danger)
    if (db > -18) return "bg-yellow-500"; // Yellow zone (caution)
    return "bg-green-500"; // Green zone (safe)
  };

  const getDbLevelWidth = (db: number) => {
    // Convert dB to percentage (assuming -60dB to 0dB range)
    const percentage = Math.max(
      0,
      Math.min(100, ((db + 60) / 60) * 100),
    );
    return `${percentage}%`;
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-2 flex-shrink-0">
        <CardTitle className="text-sm">Audio Mixer</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 space-y-2 mx-[0px] my-[-28px]">
        {audioSources.map((source, index) => (
          <div key={source.name} className="space-y-1.5">
            {/* Source name and mute button */}
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs truncate flex-1 min-w-0">
                {source.name}
              </span>
              {isFlexiStudioMode ? (
                <TooltipProvider delayDuration={0}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="relative">
                        <Button
                          size="sm"
                          variant={source.muted ? "destructive" : "outline"}
                          className="h-5 w-5 p-0 flex-shrink-0 opacity-50 cursor-not-allowed"
                          onClick={() => {}}
                        >
                          {getAudioIcon(source.type, source.muted)}
                        </Button>
                        <AlertTriangle className="absolute -top-0.5 -right-0.5 w-2 h-2 text-yellow-400" />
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
                  variant={source.muted ? "destructive" : "outline"}
                  className="h-5 w-5 p-0 flex-shrink-0"
                  onClick={() => toggleMute(index)}
                >
                  {getAudioIcon(source.type, source.muted)}
                </Button>
              )}
            </div>

            {/* dB Level Indicator */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">
                  Level:
                </span>
                <span className="text-[10px] font-mono">
                  {source.muted
                    ? "-∞"
                    : `${source.dbLevel.toFixed(1)}`}{" "}
                  dB
                </span>
              </div>

              {/* dB Level Bar */}
              <div className="h-1.5 bg-muted rounded-full overflow-hidden relative">
                {/* Background zones */}
                <div className="absolute inset-0 flex">
                  <div className="flex-1 bg-green-900/30"></div>
                  <div className="w-1/4 bg-yellow-900/30"></div>
                  <div className="w-1/6 bg-red-900/30"></div>
                </div>
                {/* Active level */}
                <div
                  className={`h-full transition-all duration-75 ${getDbLevelColor(source.dbLevel)}`}
                  style={{
                    width: source.muted
                      ? "0%"
                      : getDbLevelWidth(source.dbLevel),
                  }}
                />
              </div>

              {/* dB scale markers */}
              <div className="flex justify-between text-[9px] text-muted-foreground">
                <span>-60</span>
                <span>-30</span>
                <span>-18</span>
                <span>-6</span>
                <span>0</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}