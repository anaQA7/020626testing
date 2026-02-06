import { useState } from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { 
  Waves, 
  Home, 
  TrendingUp, 
  Mountain, 
  Trees, 
  Palmtree,
  Castle,
  Tent,
  Ship,
  Sailboat
} from "lucide-react";

const categories = [
  { id: "beachfront", label: "Beachfront", icon: Waves },
  { id: "cabins", label: "Cabins", icon: Home },
  { id: "trending", label: "Trending", icon: TrendingUp },
  { id: "mountains", label: "Mountains", icon: Mountain },
  { id: "countryside", label: "Countryside", icon: Trees },
  { id: "tropical", label: "Tropical", icon: Palmtree },
  { id: "castles", label: "Castles", icon: Castle },
  { id: "camping", label: "Camping", icon: Tent },
  { id: "boats", label: "Boats", icon: Ship },
  { id: "lakefront", label: "Lakefront", icon: Sailboat },
];

interface FilterPillBarProps {
  onFilterChange?: (filter: string) => void;
}

export function FilterPillBar({ onFilterChange }: FilterPillBarProps) {
  const [activeFilter, setActiveFilter] = useState<string>("trending");

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(filterId);
    onFilterChange?.(filterId);
  };

  return (
    <div className="w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-40">
      <ScrollArea className="w-full">
        <div className="flex gap-8 px-4 sm:px-6 lg:px-8 py-4 max-w-7xl mx-auto">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const isActive = activeFilter === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => handleFilterClick(category.id)}
                className={`flex flex-col items-center gap-2 min-w-[60px] transition-all duration-200 pb-2 border-b-2 hover:opacity-100 animate-cascade group ${
                  isActive
                    ? "border-[#222222] opacity-100"
                    : "border-transparent opacity-60 hover:border-gray-300"
                }`}
                style={{
                  animationDelay: `${index * 60}ms`,
                }}
              >
                <Icon 
                  className={`w-6 h-6 transition-colors ${
                    isActive ? "text-[#222222]" : "text-[#717171] group-hover:text-[#222222]"
                  }`} 
                />
                <span
                  className={`text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive ? "text-[#222222]" : "text-[#717171] group-hover:text-[#222222]"
                  }`}
                >
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  );
}
