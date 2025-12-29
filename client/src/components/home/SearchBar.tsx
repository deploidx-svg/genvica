import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="w-full max-w-2xl mx-auto relative z-20 -mt-8 mb-12 px-4">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="block w-full pl-12 pr-4 py-4 bg-white border border-border rounded-full shadow-lg text-lg text-foreground placeholder-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          placeholder="Search for medicines, dosage forms, or categories..."
        />
        <div className="absolute inset-0 rounded-full ring-1 ring-black/5 pointer-events-none"></div>
      </div>
    </div>
  );
}
