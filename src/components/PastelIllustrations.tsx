import React, { useState } from 'react';

const GENERATED_PLATE_SRC = '/src/assets/images/editorial_car_bike_plate_1796225315513.jpg';

export const EditorialVehiclePlate: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        className={`flex aspect-[4/3] w-full items-center justify-center border border-[#C8B6A6]/70 bg-[#FFFEFC] p-6 ${className}`}
      >
        <svg
          viewBox="0 0 400 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-label="Architectural line illustration of a compact car and city motorcycle"
        >
          <line x1="28" y1="190" x2="372" y2="190" stroke="#C8B6A6" strokeWidth="1.5" />
          <g transform="translate(46, 108)">
            <path
              d="M26 42 L44 16 C47 12, 52 10, 58 10 L100 10 C108 10, 113 13, 117 19 L129 42 Z"
              fill="#F8F3EB"
              stroke="#29252A"
              strokeWidth="1.6"
            />
            <rect x="10" y="40" width="136" height="32" rx="8" fill="#E8D2D5" stroke="#29252A" strokeWidth="1.6" />
            <circle cx="38" cy="74" r="12" fill="#29252A" />
            <circle cx="38" cy="74" r="5" fill="#F8F3EB" />
            <circle cx="116" cy="74" r="12" fill="#29252A" />
            <circle cx="116" cy="74" r="5" fill="#F8F3EB" />
          </g>
          <g transform="translate(244, 120)">
            <circle cx="18" cy="60" r="12" fill="#29252A" />
            <circle cx="18" cy="60" r="5" fill="#F8F3EB" />
            <circle cx="76" cy="60" r="12" fill="#29252A" />
            <circle cx="76" cy="60" r="5" fill="#F8F3EB" />
            <path
              d="M12 49 C14 33, 28 28, 42 32 L56 49 L80 47 C84 36, 75 17, 67 14 L62 14 L73 49"
              fill="#DCD7EA"
              stroke="#29252A"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <line x1="20" y1="32" x2="42" y2="32" stroke="#923D50" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <figure className={`overflow-hidden border border-[#C8B6A6]/70 bg-[#F8F3EB] ${className}`}>
      <img
        src={GENERATED_PLATE_SRC}
        alt="Architectural ink and watercolor illustration of a compact car and motorcycle for DriveWay Rentals"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
      />
    </figure>
  );
};
