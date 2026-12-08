export default function Logo({ className = "w-10 h-10" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="lunex-grad"
          x1="0"
          y1="0"
          x2="64"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7c3aed" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#12121f" />
      <rect
        width="64"
        height="64"
        rx="16"
        fill="url(#lunex-grad)"
        fillOpacity="0.12"
      />
      <path
        d="M20 16v32h24"
        stroke="url(#lunex-grad)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="22" r="6" fill="url(#lunex-grad)" />
    </svg>
  );
}
