export function InfinityLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg 
      className={className}
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="infinityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#C0B283" />
        </linearGradient>
      </defs>
      
      {/* Car silhouette with flowing lines */}
      <path 
        d="M20 60 Q30 40 50 45 Q70 40 80 60 Q75 70 65 65 Q50 70 35 65 Q25 70 20 60 Z" 
        fill="url(#infinityGradient)" 
        opacity="0.9"
      />
      
      {/* Infinity symbol integrated into design */}
      <path 
        d="M25 50 Q35 40 45 50 Q55 60 65 50 Q75 40 85 50 Q75 60 65 50 Q55 40 45 50 Q35 60 25 50 Z" 
        stroke="url(#infinityGradient)" 
        strokeWidth="2" 
        fill="none"
      />
      
      {/* Wheels */}
      <circle cx="35" cy="65" r="8" fill="url(#infinityGradient)" />
      <circle cx="65" cy="65" r="8" fill="url(#infinityGradient)" />
      
      {/* Highlights */}
      <path 
        d="M30 50 Q40 45 50 50" 
        stroke="url(#infinityGradient)" 
        strokeWidth="1.5" 
        fill="none" 
        opacity="0.7"
      />
    </svg>
  );
}
