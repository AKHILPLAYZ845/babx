import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";

export function StatusBar() {
  return (
    <div className="bg-card border-t border-border px-3 py-1 flex items-center gap-6 text-xs">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
        <span>REC: 00:05:42</span>
      </div>
      
      <div className="flex items-center gap-1">
        <span>CPU: 15.2%</span>
      </div>
      
      <div className="flex items-center gap-1">
        <span>60.00 fps</span>
      </div>
      
      <div className="flex items-center gap-1">
        <span>3.5Mb/s</span>
      </div>
      
      <div className="flex items-center gap-1">
        <span>1920x1080</span>
      </div>
      
      <div className="ml-auto flex items-center gap-4">
      </div>
    </div>
  );
}