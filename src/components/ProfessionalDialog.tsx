import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { AlertTriangle, XCircle, Info, CheckCircle } from "lucide-react";

interface ProfessionalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  type: 'error' | 'warning' | 'info' | 'success';
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
}

export function ProfessionalDialog({
  isOpen,
  onClose,
  onConfirm,
  type,
  title,
  message,
  confirmText = "OK",
  cancelText = "Cancel",
  showCancel = false
}: ProfessionalDialogProps) {
  const getIcon = () => {
    switch (type) {
      case 'error':
        return <XCircle className="w-6 h-6 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-yellow-500" />;
      case 'success':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      default:
        return <Info className="w-6 h-6 text-blue-500" />;
    }
  };

  const getHeaderColor = () => {
    switch (type) {
      case 'error':
        return 'text-red-400';
      case 'warning':
        return 'text-yellow-400';
      case 'success':
        return 'text-green-400';
      default:
        return 'text-blue-400';
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent 
        className="max-w-md"
      >
        <AlertDialogHeader className="flex flex-row items-center gap-3">
          {getIcon()}
          <div>
            <AlertDialogTitle className={`text-lg font-medium ${getHeaderColor()}`}>
              {title}
            </AlertDialogTitle>
          </div>
        </AlertDialogHeader>
        <AlertDialogDescription className="text-foreground text-sm leading-relaxed mt-2">
          {message}
        </AlertDialogDescription>
        <AlertDialogFooter className="flex gap-2 mt-6">
          {showCancel && (
            <AlertDialogCancel 
              onClick={onClose}
              className="px-4 py-2"
            >
              {cancelText}
            </AlertDialogCancel>
          )}
          <AlertDialogAction 
            onClick={() => {
              if (onConfirm) {
                onConfirm();
              }
              onClose();
            }}
            className="px-4 py-2 bg-primary hover:bg-primary/80"
          >
            {confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}