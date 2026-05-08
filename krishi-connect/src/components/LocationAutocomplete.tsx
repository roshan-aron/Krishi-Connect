"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { MapPin, Loader2 } from "lucide-react";
import { searchLocations } from "@/lib/indian-locations";

interface LocationAutocompleteProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
  label?: string;
  required?: boolean;
  id?: string;
}

export default function LocationAutocomplete({
  value, onChange, placeholder = "e.g. Igatpuri, Nashik, Maharashtra",
  className = "", label, required, id,
}: LocationAutocompleteProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const doSearch = useCallback((q: string) => {
    setLoading(true);
    const results = searchLocations(q, 10);
    setSuggestions(results);
    setOpen(results.length > 0);
    setHighlightIdx(-1);
    setLoading(false);
  }, []);

  const handleChange = (val: string) => {
    onChange(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (val.trim().length >= 2) {
      debounceRef.current = setTimeout(() => doSearch(val), 200);
    } else {
      setSuggestions([]);
      setOpen(false);
    }
  };

  const handleSelect = (loc: string) => { onChange(loc); setOpen(false); setSuggestions([]); };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setHighlightIdx((i) => Math.min(i + 1, suggestions.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHighlightIdx((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter" && highlightIdx >= 0) { e.preventDefault(); handleSelect(suggestions[highlightIdx]); }
    else if (e.key === "Escape") setOpen(false);
  };

  const highlightMatch = (text: string, query: string) => {
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text;
    return (<>{text.slice(0, idx)}<strong className="text-green-700">{text.slice(idx, idx + query.length)}</strong>{text.slice(idx + query.length)}</>);
  };

  return (
    <div ref={wrapperRef} className="relative">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-gray-700 block mb-1.5">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative group">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-green-500 transition-colors" />
        {loading && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 animate-spin" />}
        <input
          id={id} type="text" value={value}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => value.length >= 2 && doSearch(value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder} autoComplete="off"
          className={`w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent bg-white text-sm transition-all ${className}`}
        />
      </div>
      {open && suggestions.length > 0 && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden max-h-64 overflow-y-auto">
          {suggestions.map((loc, i) => {
            const parts = loc.split(",");
            const isState = parts.length === 1;
            return (
              <button key={loc} type="button"
                onMouseDown={() => handleSelect(loc)}
                onMouseEnter={() => setHighlightIdx(i)}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-2 border-b border-gray-50 last:border-0 ${i === highlightIdx ? "bg-green-50 text-green-800" : "text-gray-700 hover:bg-green-50 hover:text-green-800"}`}
              >
                <MapPin className={`w-3.5 h-3.5 flex-shrink-0 ${isState ? "text-amber-500" : "text-green-500"}`} />
                <span className="flex-1">{highlightMatch(loc, value)}</span>
                {isState && <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-medium">State</span>}
                {parts.length === 2 && <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-medium">District</span>}
                {parts.length >= 3 && <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-medium">Village</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
