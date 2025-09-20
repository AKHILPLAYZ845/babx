import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Plus, Minus } from "lucide-react";

export function ScenesPanel() {
  const scenes = ["Scene 1", "Scene 2", "Scene 3"];

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">Scenes</CardTitle>
          <div className="flex gap-1">
            <Button size="sm" variant="outline" className="h-6 w-6 p-0">
              <Plus className="h-2.5 w-2.5" />
            </Button>
            <Button size="sm" variant="outline" className="h-6 w-6 p-0">
              <Minus className="h-2.5 w-2.5" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-1 flex-1 overflow-auto">
        {scenes.map((scene, index) => (
          <div
            key={scene}
            className={`p-2 rounded-md cursor-pointer transition-colors text-xs ${
              index === 0 
                ? "bg-primary text-primary-foreground" 
                : "bg-muted hover:bg-muted/80"
            }`}
          >
            {scene}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}