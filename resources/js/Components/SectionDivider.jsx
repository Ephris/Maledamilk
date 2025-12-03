export default function SectionDivider() {
  return (
    <div className="relative w-full h-24 md:h-32 overflow-hidden">
      {/* Beautiful Gradient Background - Matching site colors */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-blue-50"></div>
      
      {/* Wave Pattern */}
      <div className="absolute inset-0">
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            fill="url(#gradient1)"
            opacity="0.6"
          />
          <path
            d="M0,96L48,90.7C96,85,192,75,288,74.7C384,75,480,85,576,85.3C672,85,768,75,864,69.3C960,64,1056,64,1152,69.3C1248,75,1344,85,1392,90.7L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            fill="url(#gradient2)"
            opacity="0.4"
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#003366" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#10B981" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#10B981" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#003366" stopOpacity="0.25" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

