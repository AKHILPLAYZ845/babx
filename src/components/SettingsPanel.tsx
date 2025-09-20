import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";
import { Separator } from "./ui/separator";
import { toast } from "sonner@2.0.3";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
  appState?: any;
  setAppState?: (state: any) => void;
}

export function SettingsPanel({ 
  isOpen, 
  onClose, 
  initialTab = "general", 
  appState, 
  setAppState 
}: SettingsPanelProps) {
  const [settings, setSettings] = useState({
    // General Settings
    theme: appState?.theme || "dark",
    language: appState?.language || "en",
    autoSave: true,
    confirmExit: true,
    
    // Output Settings
    outputFormat: "mp4",
    quality: "high",
    bitrate: "8000",
    fps: "60",
    resolution: "1920x1080",
    
    // Audio Settings
    sampleRate: "48000",
    audioBitrate: "320",
    audioChannels: "stereo",
    
    // Video Settings
    encoder: "h264",
    keyframeInterval: "2",
    colorFormat: "yuv420",
    
    // Hotkeys
    startRecording: "F9",
    stopRecording: "F10",
    pauseRecording: "F11",
    screenshot: "F12",
    
    // Advanced Settings
    gpuAcceleration: true,
    multipleAudioTracks: false,
    losslessRecording: false,
    bufferSize: [1024],
  });

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    
    // Immediately update app state for theme and language changes
    if ((key === 'theme' || key === 'language') && setAppState) {
      setAppState((prev: any) => ({ ...prev, [key]: value }));
      
      if (key === 'theme') {
        // Apply theme immediately to document
        const root = document.documentElement;
        if (value === 'light') {
          root.classList.remove('dark');
          root.classList.add('light');
        } else if (value === 'dark') {
          root.classList.remove('light');
          root.classList.add('dark');
        } else {
          // Auto mode - detect system preference
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          root.classList.remove('light', 'dark');
          root.classList.add(prefersDark ? 'dark' : 'light');
        }
        
        toast.success(`Theme changed to ${value}`);
      }
      
      if (key === 'language') {
        toast.success(`Language changed to ${value.toUpperCase()}`);
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="settings-panel max-w-4xl max-h-[90vh] overflow-hidden"
      >
        <DialogHeader>
          <DialogTitle>
            Settings
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue={initialTab} className="w-full h-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="general">
              General
            </TabsTrigger>
            <TabsTrigger value="output">
              Output
            </TabsTrigger>
            <TabsTrigger value="audio">
              Audio
            </TabsTrigger>
            <TabsTrigger value="video">
              Video
            </TabsTrigger>
            <TabsTrigger value="hotkeys">
              Hotkeys
            </TabsTrigger>
            <TabsTrigger value="advanced">
              Advanced
            </TabsTrigger>
          </TabsList>
          
          <div className="mt-4 overflow-y-auto max-h-[60vh]">
            <TabsContent value="general" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Theme</Label>
                      <Select value={settings.theme} onValueChange={(value) => updateSetting('theme', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dark">Dark</SelectItem>
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="auto">Auto</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Language</Label>
                      <Select value={settings.language} onValueChange={(value) => updateSetting('language', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                          <SelectItem value="de">German</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>Auto-save projects</Label>
                      <Switch
                        checked={settings.autoSave}
                        onCheckedChange={(checked) => updateSetting('autoSave', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Confirm on exit</Label>
                      <Switch
                        checked={settings.confirmExit}
                        onCheckedChange={(checked) => updateSetting('confirmExit', checked)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="output" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Output Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Output Format</Label>
                      <Select value={settings.outputFormat} onValueChange={(value) => updateSetting('outputFormat', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mp4">MP4</SelectItem>
                          <SelectItem value="mov">MOV</SelectItem>
                          <SelectItem value="avi">AVI</SelectItem>
                          <SelectItem value="mkv">MKV</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Quality</Label>
                      <Select value={settings.quality} onValueChange={(value) => updateSetting('quality', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="lossless">Lossless</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Video Bitrate (kbps)</Label>
                      <Input
                        value={settings.bitrate}
                        onChange={(e) => updateSetting('bitrate', e.target.value)}
                        placeholder="8000"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Frame Rate</Label>
                      <Select value={settings.fps} onValueChange={(value) => updateSetting('fps', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30">30 FPS</SelectItem>
                          <SelectItem value="60">60 FPS</SelectItem>
                          <SelectItem value="120">120 FPS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Resolution</Label>
                    <Select value={settings.resolution} onValueChange={(value) => updateSetting('resolution', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1920x1080">1920x1080 (1080p)</SelectItem>
                        <SelectItem value="2560x1440">2560x1440 (1440p)</SelectItem>
                        <SelectItem value="3840x2160">3840x2160 (4K)</SelectItem>
                        <SelectItem value="1280x720">1280x720 (720p)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="audio" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Audio Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Sample Rate (Hz)</Label>
                      <Select value={settings.sampleRate} onValueChange={(value) => updateSetting('sampleRate', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="44100">44,100 Hz</SelectItem>
                          <SelectItem value="48000">48,000 Hz</SelectItem>
                          <SelectItem value="96000">96,000 Hz</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Audio Bitrate (kbps)</Label>
                      <Select value={settings.audioBitrate} onValueChange={(value) => updateSetting('audioBitrate', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="128">128 kbps</SelectItem>
                          <SelectItem value="192">192 kbps</SelectItem>
                          <SelectItem value="320">320 kbps</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Audio Channels</Label>
                    <Select value={settings.audioChannels} onValueChange={(value) => updateSetting('audioChannels', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mono">Mono</SelectItem>
                        <SelectItem value="stereo">Stereo</SelectItem>
                        <SelectItem value="surround">5.1 Surround</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="video" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Video Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Video Encoder</Label>
                      <Select value={settings.encoder} onValueChange={(value) => updateSetting('encoder', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="h264">H.264</SelectItem>
                          <SelectItem value="h265">H.265 (HEVC)</SelectItem>
                          <SelectItem value="av1">AV1</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Keyframe Interval (seconds)</Label>
                      <Input
                        value={settings.keyframeInterval}
                        onChange={(e) => updateSetting('keyframeInterval', e.target.value)}
                        placeholder="2"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Color Format</Label>
                    <Select value={settings.colorFormat} onValueChange={(value) => updateSetting('colorFormat', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yuv420">YUV 4:2:0</SelectItem>
                        <SelectItem value="yuv422">YUV 4:2:2</SelectItem>
                        <SelectItem value="yuv444">YUV 4:4:4</SelectItem>
                        <SelectItem value="rgb">RGB</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="hotkeys" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Hotkey Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>Start Recording</Label>
                      <Input
                        value={settings.startRecording}
                        onChange={(e) => updateSetting('startRecording', e.target.value)}
                        className="w-24"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Stop Recording</Label>
                      <Input
                        value={settings.stopRecording}
                        onChange={(e) => updateSetting('stopRecording', e.target.value)}
                        className="w-24"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Pause Recording</Label>
                      <Input
                        value={settings.pauseRecording}
                        onChange={(e) => updateSetting('pauseRecording', e.target.value)}
                        className="w-24"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Take Screenshot</Label>
                      <Input
                        value={settings.screenshot}
                        onChange={(e) => updateSetting('screenshot', e.target.value)}
                        className="w-24"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="advanced" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Advanced Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>GPU Acceleration</Label>
                      <Switch
                        checked={settings.gpuAcceleration}
                        onCheckedChange={(checked) => updateSetting('gpuAcceleration', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Multiple Audio Tracks</Label>
                      <Switch
                        checked={settings.multipleAudioTracks}
                        onCheckedChange={(checked) => updateSetting('multipleAudioTracks', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Lossless Recording</Label>
                      <Switch
                        checked={settings.losslessRecording}
                        onCheckedChange={(checked) => updateSetting('losslessRecording', checked)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Buffer Size: {settings.bufferSize[0]} samples</Label>
                      <Slider
                        value={settings.bufferSize}
                        onValueChange={(value) => updateSetting('bufferSize', value)}
                        max={4096}
                        min={128}
                        step={128}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
          
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={onClose}>Save Settings</Button>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}