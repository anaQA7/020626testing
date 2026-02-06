import { useState, useEffect, useRef } from "react";
import { SearchBar, SearchParams } from "./SearchBar";
import { FilterPillBar } from "./FilterPillBar";
import { PropertyCard } from "./PropertyCard";
import { QuickFilters, Filters } from "./QuickFilters";
import { MapToggle } from "./MapToggle";
import { mockProperties } from "@/data/mockProperties";

export function PropertyListing() {
  const [activeFilter, setActiveFilter] = useState("trending");
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const [filters, setFilters] = useState<Filters | null>(null);
  const [displayedProperties, setDisplayedProperties] = useState(mockProperties.slice(0, 6));
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef<HTMLDivElement>(null);

  // Infinite scroll implementation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setTimeout(() => {
            setDisplayedProperties((prev) => {
              const nextBatch = mockProperties.slice(prev.length, prev.length + 3);
              if (nextBatch.length === 0) {
                setHasMore(false);
                return prev;
              }
              return [...prev, ...nextBatch];
            });
          }, 500);
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [hasMore, displayedProperties.length]);

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
    // In a real app, this would trigger an API call with the search parameters
    console.log("Search params:", params);
  };

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    // In a real app, this would filter the properties based on the category
    console.log("Active filter:", filter);
  };

  const handleFiltersChange = (newFilters: Filters) => {
    setFilters(newFilters);
    // In a real app, this would filter the properties based on the filters
    console.log("Filters:", newFilters);
  };

  const handleMapToggle = (showMap: boolean) => {
    // In a real app, this would show/hide the map view
    console.log("Show map:", showMap);
  };

  // Determine if a property should be featured (every 8th property)
  const shouldBeFeatured = (index: number) => {
    return (index + 1) % 8 === 0;
  };

  return (
    <div className="min-h-screen bg-[#F7F5F3]">
      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} />

      {/* Filter Pill Bar */}
      <FilterPillBar onFilterChange={handleFilterChange} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Filters */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display font-semibold text-2xl text-[#222222] mb-1">
              Stays nearby
            </h2>
            <p className="text-[#717171]">
              {displayedProperties.length}+ properties
            </p>
          </div>
          <QuickFilters onFiltersChange={handleFiltersChange} />
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {displayedProperties.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              featured={shouldBeFeatured(index)}
              index={index}
            />
          ))}
        </div>

        {/* Loading indicator for infinite scroll */}
        {hasMore && (
          <div ref={observerTarget} className="py-8 flex justify-center">
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-[#FF5A5F] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-2 h-2 bg-[#FF5A5F] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-[#FF5A5F] rounded-full animate-bounce"></div>
            </div>
          </div>
        )}
      </div>

      {/* Map Toggle */}
      <MapToggle onToggle={handleMapToggle} />
    </div>
  );
}
