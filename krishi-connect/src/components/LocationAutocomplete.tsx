"use client";
import { useState, useRef, useEffect } from "react";
import { MapPin } from "lucide-react";

const INDIAN_LOCATIONS = [
  // States
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  // Major cities and districts
  "Mumbai, Maharashtra", "Pune, Maharashtra", "Nagpur, Maharashtra", "Nashik, Maharashtra",
  "Delhi", "New Delhi", "Gurugram, Haryana", "Faridabad, Haryana",
  "Bengaluru, Karnataka", "Mysuru, Karnataka", "Hubballi, Karnataka",
  "Chennai, Tamil Nadu", "Coimbatore, Tamil Nadu", "Madurai, Tamil Nadu",
  "Hyderabad, Telangana", "Warangal, Telangana", "Nizamabad, Telangana",
  "Ahmedabad, Gujarat", "Surat, Gujarat", "Vadodara, Gujarat", "Rajkot, Gujarat",
  "Jaipur, Rajasthan", "Jodhpur, Rajasthan", "Udaipur, Rajasthan", "Kota, Rajasthan",
  "Lucknow, Uttar Pradesh", "Kanpur, Uttar Pradesh", "Agra, Uttar Pradesh", "Varanasi, Uttar Pradesh",
  "Patna, Bihar", "Gaya, Bihar", "Muzaffarpur, Bihar",
  "Bhopal, Madhya Pradesh", "Indore, Madhya Pradesh", "Gwalior, Madhya Pradesh",
  "Kolkata, West Bengal", "Howrah, West Bengal", "Siliguri, West Bengal",
  "Chandigarh", "Ludhiana, Punjab", "Amritsar, Punjab",
  "Dehradun, Uttarakhand", "Haridwar, Uttarakhand",
  "Bhubaneswar, Odisha", "Cuttack, Odisha",
  "Ranchi, Jharkhand", "Jamshedpur, Jharkhand",
  "Guwahati, Assam",
  "Thiruvananthapuram, Kerala", "Kochi, Kerala", "Kozhikode, Kerala",
  // Common farming villages and talukas
  "Nashik", "Ahmednagar", "Satara", "Solapur", "Kolhapur",
  "Amravati", "Yavatmal", "Nanded", "Aurangabad",
  "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda",
  "Hisar, Haryana", "Karnal, Haryana", "Rohtak, Haryana",
  "Meerut, Uttar Pradesh", "Bareilly, Uttar Pradesh", "Aligarh, Uttar Pradesh",
  "Guntur, Andhra Pradesh", "Vijayawada, Andhra Pradesh", "Visakhapatnam, Andhra Pradesh",
  "Tirupur, Tamil Nadu", "Salem, Tamil Nadu", "Trichy, Tamil Nadu",
  "Hubli, Karnataka", "Dharwad, Karnataka", "Belgaum, Karnataka",
];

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
  value,
  onChange,
  placeholder = "e.g. Nashik, Maharashtra",
  className = "",
  label,
  required,
  id,
}: LocationAutocompleteProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleChange = (val: string) => {
    onChange(val);
    if (val.trim().length >= 2) {
      const q = val.toLowerCase();
      const filtered = INDIAN_LOCATIONS.filter((loc) =>
        loc.toLowerCase().includes(q)
      ).slice(0, 8);
      setSuggestions(filtered);
      setOpen(filtered.length > 0);
    } else {
      setSuggestions([]);
      setOpen(false);
    }
  };

  const handleSelect = (loc: string) => {
    onChange(loc);
    setOpen(false);
    setSuggestions([]);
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
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => value.length >= 2 && setOpen(suggestions.length > 0)}
          placeholder={placeholder}
          autoComplete="off"
          className={`w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent bg-white text-sm transition-all ${className}`}
        />
      </div>
      {open && suggestions.length > 0 && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden">
          {suggestions.map((loc) => (
            <button
              key={loc}
              type="button"
              onMouseDown={() => handleSelect(loc)}
              className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-800 transition-colors flex items-center gap-2 border-b border-gray-50 last:border-0"
            >
              <MapPin className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
              {loc}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
