import { Star } from "lucide-react";
import { useState } from "react";

// Display-only stars
export function StarDisplay({ rating = 5, size = 16 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= rating
              ? "fill-amber-400 text-amber-400"
              : "text-slate-600"
          }
        />
      ))}
    </div>
  );
}

// Interactive star input
export function StarInput({ value, onChange, size = 28 }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-125"
        >
          <Star
            size={size}
            className={
              i <= (hover || value)
                ? "fill-amber-400 text-amber-400"
                : "text-slate-600"
            }
          />
        </button>
      ))}
    </div>
  );
}
