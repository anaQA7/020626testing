import { useState } from "react";
import { Map } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MapToggleProps {
  onToggle?: (showMap: boolean) => void;
}

export function MapToggle({ onToggle }: MapToggleProps) {
  const [showMap, setShowMap] = useState(false);

  const handleToggle = () => {
    const newState = !showMap;
    setShowMap(newState);
    onToggle?.(newState);
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <Button
        onClick={handleToggle}
        className="bg-[#222222] hover:bg-[#222222]/90 text-white rounded-full px-6 py-6 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.16)] transition-all duration-200 active:scale-95"
      >
        <Map className="w-5 h-5 mr-2" />
        {showMap ? "Show list" : "Show map"}
      </Button>
    </div>
  );
}
