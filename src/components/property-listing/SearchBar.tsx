import { useState } from "react";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";

interface SearchBarProps {
  onSearch?: (params: SearchParams) => void;
}

export interface SearchParams {
  location: string;
  checkIn: Date | undefined;
  checkOut: Date | undefined;
  guests: number;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(2);
  const [activeInput, setActiveInput] = useState<string | null>(null);

  const handleSearch = () => {
    onSearch?.({ location, checkIn, checkOut, guests });
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 animate-cascade">
      <div className="bg-white rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md border border-black/5 p-2 flex flex-col sm:flex-row gap-2 sm:gap-0">
        {/* Location */}
        <div className="flex-1 px-6 py-3 border-b sm:border-b-0 sm:border-r border-gray-200">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[#717171]" />
            <div className="flex-1">
              <label className="text-xs font-semibold text-[#222222] block mb-1">
                Where
              </label>
              <Input
                type="text"
                placeholder="Search destinations"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onFocus={() => setActiveInput("location")}
                onBlur={() => setActiveInput(null)}
                className="border-none p-0 h-6 text-sm focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-[#717171]"
              />
            </div>
          </div>
        </div>

        {/* Check In */}
        <Popover>
          <PopoverTrigger asChild>
            <div className="flex-1 px-6 py-3 border-b sm:border-b-0 sm:border-r border-gray-200 cursor-pointer hover:bg-gray-50 rounded-full transition-colors">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-[#717171]" />
                <div className="flex-1">
                  <label className="text-xs font-semibold text-[#222222] block mb-1">
                    Check in
                  </label>
                  <div className="text-sm text-[#717171]">
                    {checkIn ? format(checkIn, "MMM dd") : "Add dates"}
                  </div>
                </div>
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarComponent
              mode="single"
              selected={checkIn}
              onSelect={setCheckIn}
              disabled={(date) => date < new Date()}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        {/* Check Out */}
        <Popover>
          <PopoverTrigger asChild>
            <div className="flex-1 px-6 py-3 border-b sm:border-b-0 sm:border-r border-gray-200 cursor-pointer hover:bg-gray-50 rounded-full transition-colors">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-[#717171]" />
                <div className="flex-1">
                  <label className="text-xs font-semibold text-[#222222] block mb-1">
                    Check out
                  </label>
                  <div className="text-sm text-[#717171]">
                    {checkOut ? format(checkOut, "MMM dd") : "Add dates"}
                  </div>
                </div>
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarComponent
              mode="single"
              selected={checkOut}
              onSelect={setCheckOut}
              disabled={(date) => date < (checkIn || new Date())}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        {/* Guests */}
        <Popover>
          <PopoverTrigger asChild>
            <div className="flex-1 px-6 py-3 cursor-pointer hover:bg-gray-50 rounded-full transition-colors">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-[#717171]" />
                <div className="flex-1">
                  <label className="text-xs font-semibold text-[#222222] block mb-1">
                    Guests
                  </label>
                  <div className="text-sm text-[#717171]">
                    {guests} {guests === 1 ? "guest" : "guests"}
                  </div>
                </div>
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-64" align="end">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-sm">Adults</div>
                  <div className="text-xs text-[#717171]">Ages 13 or above</div>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    disabled={guests <= 1}
                  >
                    -
                  </Button>
                  <span className="w-8 text-center font-medium">{guests}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setGuests(Math.min(16, guests + 1))}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Search Button */}
        <div className="flex items-center justify-center px-2">
          <Button
            onClick={handleSearch}
            className="bg-[#FF5A5F] hover:bg-[#FF5A5F]/90 text-white rounded-full h-12 w-12 sm:h-14 sm:w-14 p-0 shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
