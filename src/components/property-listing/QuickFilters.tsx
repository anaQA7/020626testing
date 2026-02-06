import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

const propertyTypes = [
  { id: "house", label: "House" },
  { id: "apartment", label: "Apartment" },
  { id: "guesthouse", label: "Guesthouse" },
  { id: "hotel", label: "Hotel" },
];

const amenities = [
  { id: "wifi", label: "Wifi" },
  { id: "kitchen", label: "Kitchen" },
  { id: "parking", label: "Free parking" },
  { id: "ac", label: "Air conditioning" },
  { id: "pool", label: "Pool" },
  { id: "hotTub", label: "Hot tub" },
];

interface QuickFiltersProps {
  onFiltersChange?: (filters: Filters) => void;
}

export interface Filters {
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
}

export function QuickFilters({ onFiltersChange }: QuickFiltersProps) {
  const [open, setOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 500]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const activeFilterCount = 
    (priceRange[0] !== 50 || priceRange[1] !== 500 ? 1 : 0) +
    selectedPropertyTypes.length +
    selectedAmenities.length;

  const handlePropertyTypeToggle = (typeId: string) => {
    setSelectedPropertyTypes((prev) =>
      prev.includes(typeId) ? prev.filter((id) => id !== typeId) : [...prev, typeId]
    );
  };

  const handleAmenityToggle = (amenityId: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId) ? prev.filter((id) => id !== amenityId) : [...prev, amenityId]
    );
  };

  const handleApplyFilters = () => {
    onFiltersChange?.({
      priceRange,
      propertyTypes: selectedPropertyTypes,
      amenities: selectedAmenities,
    });
    setOpen(false);
  };

  const handleClearFilters = () => {
    setPriceRange([50, 500]);
    setSelectedPropertyTypes([]);
    setSelectedAmenities([]);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          className="rounded-xl border-gray-300 hover:border-gray-400 transition-colors relative"
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filters
          {activeFilterCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-[#FF5A5F] hover:bg-[#FF5A5F]"
            >
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md overflow-y-auto"
      >
        <SheetHeader className="pb-6 border-b">
          <SheetTitle className="font-display text-xl">Filters</SheetTitle>
        </SheetHeader>

        <div className="py-6 space-y-8">
          {/* Price Range */}
          <div>
            <h3 className="font-semibold text-base mb-4">Price range</h3>
            <div className="space-y-4">
              <Slider
                value={priceRange}
                onValueChange={(value) => setPriceRange(value as [number, number])}
                min={0}
                max={1000}
                step={10}
                className="mb-4"
              />
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-[#717171] mb-1">Minimum</span>
                  <div className="font-mono font-semibold text-sm">
                    ${priceRange[0]}
                  </div>
                </div>
                <div className="h-px w-8 bg-gray-300" />
                <div className="flex flex-col">
                  <span className="text-xs text-[#717171] mb-1">Maximum</span>
                  <div className="font-mono font-semibold text-sm">
                    ${priceRange[1]}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Property Type */}
          <div>
            <h3 className="font-semibold text-base mb-4">Property type</h3>
            <div className="space-y-3">
              {propertyTypes.map((type) => (
                <div key={type.id} className="flex items-center space-x-3">
                  <Checkbox
                    id={type.id}
                    checked={selectedPropertyTypes.includes(type.id)}
                    onCheckedChange={() => handlePropertyTypeToggle(type.id)}
                  />
                  <label
                    htmlFor={type.id}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {type.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="font-semibold text-base mb-4">Amenities</h3>
            <div className="space-y-3">
              {amenities.map((amenity) => (
                <div key={amenity.id} className="flex items-center space-x-3">
                  <Checkbox
                    id={amenity.id}
                    checked={selectedAmenities.includes(amenity.id)}
                    onCheckedChange={() => handleAmenityToggle(amenity.id)}
                  />
                  <label
                    htmlFor={amenity.id}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {amenity.label}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 left-0 right-0 bg-white border-t pt-4 pb-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleClearFilters}
            className="text-sm underline"
          >
            Clear all
          </Button>
          <Button
            onClick={handleApplyFilters}
            className="bg-[#FF5A5F] hover:bg-[#FF5A5F]/90 text-white rounded-lg px-6"
          >
            Show results
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
