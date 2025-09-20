import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";

interface RecordingSettingsPanelProps {
  // Props for recording settings
}

export function RecordingSettingsPanel({}: RecordingSettingsPanelProps) {
  const [quality, setQuality] = React.useState("1080p");
  const [format, setFormat] = React.useState("mp4");
  const [fps, setFps] = React.useState("60");
  const [bitrate, setBitrate] = React.useState("8000");
  const [audioQuality, setAudioQuality] = React.useState("320");

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-2 flex-shrink-0">
        <CardTitle className="text-sm">Recording Settings</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 mx-[0px] my-[-28px]">
        <div className="space-y-1.5 h-full overflow-y-auto recording-settings-scrollable px-4 mx-[-13px] mx-[-15px] my-[0px]">
          {/* Video Quality */}
          <div className="space-y-1">
            <Label className="text-[10px] text-muted-foreground font-medium block">Video Quality</Label>
            <Select value={quality} onValueChange={setQuality}>
              <SelectTrigger className="h-7 w-full text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="4k">4K (3840x2160)</SelectItem>
                <SelectItem value="1440p">1440p (2560x1440)</SelectItem>
                <SelectItem value="1080p">1080p (1920x1080)</SelectItem>
                <SelectItem value="720p">720p (1280x720)</SelectItem>
                <SelectItem value="480p">480p (854x480)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Recording Format */}
          <div className="space-y-1">
            <Label className="text-[10px] text-muted-foreground font-medium block">Recording Format</Label>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger className="h-7 w-full text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mp4">MP4 (H.264)</SelectItem>
                <SelectItem value="mkv">MKV (H.264)</SelectItem>
                <SelectItem value="avi">AVI (H.264)</SelectItem>
                <SelectItem value="mov">MOV (H.264)</SelectItem>
                <SelectItem value="webm">WebM (VP9)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Frame Rate */}
          <div className="space-y-1">
            <Label className="text-[10px] text-muted-foreground font-medium block">Frame Rate (FPS)</Label>
            <Select value={fps} onValueChange={setFps}>
              <SelectTrigger className="h-7 w-full text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="120">120 FPS</SelectItem>
                <SelectItem value="60">60 FPS</SelectItem>
                <SelectItem value="30">30 FPS</SelectItem>
                <SelectItem value="24">24 FPS</SelectItem>
                <SelectItem value="15">15 FPS</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Video Bitrate */}
          <div className="space-y-1">
            <Label className="text-[10px] text-muted-foreground font-medium block">Video Bitrate (Kbps)</Label>
            <Select value={bitrate} onValueChange={setBitrate}>
              <SelectTrigger className="h-7 w-full text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15000">15,000 Kbps (High)</SelectItem>
                <SelectItem value="8000">8,000 Kbps (Medium)</SelectItem>
                <SelectItem value="4000">4,000 Kbps (Low)</SelectItem>
                <SelectItem value="2000">2,000 Kbps (Very Low)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Audio Quality */}
          <div className="space-y-1">
            <Label className="text-[10px] text-muted-foreground font-medium block">Audio Quality (Kbps)</Label>
            <Select value={audioQuality} onValueChange={setAudioQuality}>
              <SelectTrigger className="h-7 w-full text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="320">320 Kbps (High)</SelectItem>
                <SelectItem value="256">256 Kbps (Medium)</SelectItem>
                <SelectItem value="192">192 Kbps (Standard)</SelectItem>
                <SelectItem value="128">128 Kbps (Low)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}