"use client";

interface Props {
  count: number;
}

export default function CartIcon({ count }: Props) {
  return (
    <div className="relative inline-flex">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7 text-gray-700"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9M9 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z"
        />
      </svg>
      {count > 0 && (
        <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 flex items-center justify-center rounded-full bg-indigo-600 text-white text-xs font-bold">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </div>
  );
}
