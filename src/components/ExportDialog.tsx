import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card } from "./ui/card";
import { FileVideo, FileAudio, Settings } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  exportType: 'video' | 'audio' | 'custom';
  onExport: (filename: string, format: string, quality: string) => void;
}

export function ExportDialog({
  isOpen,
  onClose,
  exportType,
  onExport
}: ExportDialogProps) {
  const [filename, setFilename] = useState('');
  const [format, setFormat] = useState(exportType === 'video' ? 'mp4' : exportType === 'audio' ? 'mp3' : 'mp4');
  const [quality, setQuality] = useState('high');
  const [saveLocation, setSaveLocation] = useState('Downloads');

  const getIcon = () => {
    switch (exportType) {
      case 'video':
        return <FileVideo className="w-5 h-5 text-blue-400" />;
      case 'audio':
        return <FileAudio className="w-5 h-5 text-green-400" />;
      case 'custom':
        return <Settings className="w-5 h-5 text-purple-400" />;
      default:
        return <FileVideo className="w-5 h-5" />;
    }
  };

  const getTitle = () => {
    switch (exportType) {
      case 'video':
        return 'Export Video Recording';
      case 'audio':
        return 'Export Audio Recording';
      case 'custom':
        return 'Export Custom Format';
      default:
        return 'Export Recording';
    }
  };

  const getFormatOptions = () => {
    switch (exportType) {
      case 'video':
        return [
          { value: 'mp4', label: 'MP4 (H.264)' },
          { value: 'mov', label: 'MOV (QuickTime)' },
          { value: 'avi', label: 'AVI (Uncompressed)' },
          { value: 'mkv', label: 'MKV (Matroska)' }
        ];
      case 'audio':
        return [
          { value: 'mp3', label: 'MP3 (Compressed)' },
          { value: 'wav', label: 'WAV (Lossless)' },
          { value: 'flac', label: 'FLAC (Lossless)' },
          { value: 'ogg', label: 'OGG (Compressed)' }
        ];
      case 'custom':
        return [
          { value: 'mp4', label: 'MP4 Video' },
          { value: 'mov', label: 'MOV Video' },
          { value: 'mp3', label: 'MP3 Audio' },
          { value: 'wav', label: 'WAV Audio' },
          { value: 'gif', label: 'Animated GIF' },
          { value: 'webm', label: 'WebM Video' }
        ];
      default:
        return [];
    }
  };

  const handleExport = () => {
    if (!filename.trim()) {
      toast.error('Please enter a filename');
      return;
    }

    const fullFilename = `${filename}.${format}`;
    onExport(fullFilename, format, quality);
    
    // Reset form
    setFilename('');
    setFormat(exportType === 'video' ? 'mp4' : exportType === 'audio' ? 'mp3' : 'mp4');
    setQuality('high');
    
    onClose();
  };

  const handleBrowseLocation = () => {
    // Simulate file browser
    const locations = ['Downloads', 'Desktop', 'Documents', 'Videos', 'Music', 'Custom Folder'];
    const randomLocation = locations[Math.floor(Math.random() * locations.length)];
    setSaveLocation(randomLocation);
    toast.info(`Save location changed to ${randomLocation}`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getIcon()}
            {getTitle()}
          </DialogTitle>
          <DialogDescription>
            Choose your export settings and save location.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {/* Filename Input */}
          <div className="space-y-2">
            <Label htmlFor="filename">Filename</Label>
            <Input
              id="filename"
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
              placeholder={`BabXRec_Recording_${new Date().toISOString().slice(0, 10)}`}
              className="w-full"
            />
          </div>

          {/* Format Selection */}
          <div className="space-y-2">
            <Label>Format</Label>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {getFormatOptions().map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Quality Selection */}
          <div className="space-y-2">
            <Label>Quality</Label>
            <Select value={quality} onValueChange={setQuality}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low (Fast export)</SelectItem>
                <SelectItem value="medium">Medium (Balanced)</SelectItem>
                <SelectItem value="high">High (Best quality)</SelectItem>
                <SelectItem value="lossless">Lossless (Largest file)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Save Location */}
          <div className="space-y-2">
            <Label>Save Location</Label>
            <Card className="p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{saveLocation}</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleBrowseLocation}
                >
                  Browse
                </Button>
              </div>
            </Card>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleExport}>
            Export Recording
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}