"use client";

import { VariantOption } from "@/types/product";

interface Props {
  label: string;
  options: VariantOption[];
  selected: string;
  disabledValues?: string[];
  onChange: (value: string) => void;
}

export default function VariantSelector({ label, options, selected, disabledValues = [], onChange }: Props) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-500 mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const disabled = disabledValues.includes(opt.value);
          const active = selected === opt.value;
          return (
            <button
              key={opt.value}
              disabled={disabled}
              onClick={() => onChange(opt.value)}
              className={[
                "px-4 py-2 rounded-lg border text-sm font-medium transition-all",
                active
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                  : "border-gray-200 text-gray-700 hover:border-gray-400",
                disabled ? "opacity-40 cursor-not-allowed line-through" : "cursor-pointer",
              ].join(" ")}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
