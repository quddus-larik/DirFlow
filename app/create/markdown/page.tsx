import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { Input } from "@/components/ui/input";

export default function Page() {
  return (
    <div className="px-5 flex items-center justify-center h-svh w-full">
      <div className="w-1/2 h-24 bg-muted-foreground/20 rounded-lg p-1">
        <Input className="w-full" type="text" placeholder="Paste your public repo url" />
        <div className="w-full">
          
        </div>
      </div>
    </div>
  );
}
