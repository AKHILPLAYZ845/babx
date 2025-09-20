import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { AlertTriangle, MicOff, VolumeX, FileX, Wifi, HardDrive } from "lucide-react";

export type SystemErrorType = 
  | 'microphone-not-detected'
  | 'audio-output-not-found' 
  | 'export-failed'
  | 'storage-full'
  | 'network-error'
  | 'permission-denied';

interface SystemErrorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onRetry?: () => void;
  errorType: SystemErrorType;
  details?: string;
}

export function SystemErrorDialog({
  isOpen,
  onClose,
  onRetry,
  errorType,
  details
}: SystemErrorDialogProps) {
  const getErrorConfig = () => {
    switch (errorType) {
      case 'microphone-not-detected':
        return {
          icon: <MicOff className="w-6 h-6 text-red-500" />,
          title: 'Microphone Not Detected',
          message: 'No microphone device was found. Please check your microphone connection and ensure it\'s properly connected to your computer.',
          suggestions: 'Try: Check USB connection, enable microphone permissions, or restart your audio drivers.',
          showRetry: true
        };
      
      case 'audio-output-not-found':
        return {
          icon: <VolumeX className="w-6 h-6 text-red-500" />,
          title: 'No Audio Output Device Found',
          message: 'No audio output device (speakers/headphones) was detected. Audio monitoring and playback will not be available.',
          suggestions: 'Try: Check speaker/headphone connection, update audio drivers, or select a different output device.',
          showRetry: true
        };
      
      case 'export-failed':
        return {
          icon: <FileX className="w-6 h-6 text-red-500" />,
          title: 'File Export Failed',
          message: 'The recording export process failed. This could be due to insufficient storage space or file permissions.',
          suggestions: 'Try: Check available disk space, ensure write permissions, or choose a different save location.',
          showRetry: true
        };
      
      case 'storage-full':
        return {
          icon: <HardDrive className="w-6 h-6 text-orange-500" />,
          title: 'Storage Space Low',
          message: 'Your storage device is running low on space. Recording may stop automatically to prevent data loss.',
          suggestions: 'Free up disk space by deleting unnecessary files or choose a different storage location.',
          showRetry: false
        };
      
      case 'network-error':
        return {
          icon: <Wifi className="w-6 h-6 text-red-500" />,
          title: 'Network Connection Error',
          message: 'Unable to connect to required services. Some features may not work properly.',
          suggestions: 'Check your internet connection and try again.',
          showRetry: true
        };
      
      case 'permission-denied':
        return {
          icon: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
          title: 'Permission Denied',
          message: 'BabXRec does not have the necessary permissions to access your camera, microphone, or screen recording.',
          suggestions: 'Please grant the required permissions in your browser settings and reload the page.',
          showRetry: true
        };
      
      default:
        return {
          icon: <AlertTriangle className="w-6 h-6 text-red-500" />,
          title: 'Unknown Error',
          message: 'An unexpected error occurred.',
          suggestions: 'Please try again or restart the application.',
          showRetry: true
        };
    }
  };

  const config = getErrorConfig();

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader className="flex flex-row items-center gap-3">
          {config.icon}
          <div>
            <AlertDialogTitle className="text-lg font-medium text-red-400">
              {config.title}
            </AlertDialogTitle>
          </div>
        </AlertDialogHeader>
        
        <AlertDialogDescription className="text-foreground text-sm leading-relaxed mt-2">
          <div className="space-y-3">
            <p>{config.message}</p>
            {details && (
              <div className="p-3 bg-muted/20 rounded-md border border-border">
                <p className="text-xs text-muted-foreground">{details}</p>
              </div>
            )}
            <div className="p-3 bg-blue-500/10 rounded-md border border-blue-500/20">
              <p className="text-xs text-blue-300">
                <strong>Suggestions:</strong> {config.suggestions}
              </p>
            </div>
          </div>
        </AlertDialogDescription>
        
        <AlertDialogFooter className="flex gap-2 mt-6">
          <AlertDialogCancel onClick={onClose} className="px-4 py-2">
            Dismiss
          </AlertDialogCancel>
          {config.showRetry && onRetry && (
            <AlertDialogAction 
              onClick={() => {
                onRetry();
                onClose();
              }}
              className="px-4 py-2 bg-primary hover:bg-primary/80"
            >
              Try Again
            </AlertDialogAction>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}