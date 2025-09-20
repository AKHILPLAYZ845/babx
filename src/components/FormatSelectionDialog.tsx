import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { FileVideo, FileAudio } from "lucide-react";

interface FormatSelectionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onFormatSelect: (format: 'mp4' | 'mov') => void;
  title: string;
  description: string;
  type?: 'video' | 'audio';
}

export function FormatSelectionDialog({
  isOpen,
  onClose,
  onFormatSelect,
  title,
  description,
  type = 'video'
}: FormatSelectionDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {type === 'video' ? <FileVideo className="w-5 h-5" /> : <FileAudio className="w-5 h-5" />}
            {title}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-3 py-4">
          <Card 
            className="p-4 cursor-pointer transition-colors hover:bg-accent/50 border-2 hover:border-primary/50"
            onClick={() => onFormatSelect('mp4')}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">
                  MP4 Format
                </h4>
                <p className="text-sm text-muted-foreground">
                  Most compatible, smaller file size
                </p>
              </div>
              <div className="text-2xl font-mono text-primary">
                .mp4
              </div>
            </div>
          </Card>
          
          <Card 
            className="p-4 cursor-pointer transition-colors hover:bg-accent/50 border-2 hover:border-primary/50"
            onClick={() => onFormatSelect('mov')}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">
                  MOV Format
                </h4>
                <p className="text-sm text-muted-foreground">
                  Higher quality, larger file size
                </p>
              </div>
              <div className="text-2xl font-mono text-primary">
                .mov
              </div>
            </div>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}