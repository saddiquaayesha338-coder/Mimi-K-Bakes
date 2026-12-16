import React, { useState } from "react";
import type { CupcakeFlavour } from "../data/bakeryData";

interface CroppedBakeryPhotoProps {
  src: string;
  alt: string;
  objectPosition?: string;
  className?: string;
  aspectClass?: string;
  scaleClass?: string;
}

export const CroppedBakeryPhoto: React.FC<CroppedBakeryPhotoProps> = ({
  src,
  alt,
  objectPosition = "50% 45%",
  className = "",
  aspectClass = "aspect-square",
  scaleClass = "scale-[1.03]",
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${aspectClass} w-full bg-[#E5D5C1] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <MimiCrestMark className="w-10 h-10 text-[#76513B] mb-2" />
        <p className="font-serif text-lg text-[#382419]">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[#E5D5C1] relative ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07] ${scaleClass}`}
      />
    </div>
  );
};

interface EditorialPhotoProps {
  src: string;
  alt: string;
  className?: string;
}

export const EditorialPhoto: React.FC<EditorialPhotoProps> = ({
  src,
  alt,
  className = "",
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full min-h-[280px] bg-[#E5D5C1] flex flex-col items-center justify-center p-8 text-center ${className}`}
      >
        <MimiCrestMark className="w-12 h-12 text-[#76513B] mb-3" />
        <p className="font-serif text-xl text-[#382419]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const MimiCrestMark: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 7C34.2 7 35.8 8.8 35.8 11C35.8 12.7 34.8 14.1 33.4 14.7C37.5 15.6 40.6 18.8 41.3 22.8C45.3 23.6 48.2 26.8 48.2 30.8C48.2 32.3 47.7 33.7 46.8 34.8H17.2C16.3 33.7 15.8 32.3 15.8 30.8C15.8 26.8 18.7 23.6 22.7 22.8C23.4 18.8 26.5 15.6 30.6 14.7C29.2 14.1 28.2 12.7 28.2 11C28.2 8.8 29.8 7 32 7Z"
      fill="currentColor"
    />
    <path
      d="M17.8 37.5H46.2L42.8 54.5C42.5 55.9 41.2 57 39.8 57H24.2C22.8 57 21.5 55.9 21.2 54.5L17.8 37.5Z"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M25.5 38.2L27.2 56.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M32 38.2V56.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M38.5 38.2L36.8 56.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const BotanicalCupcakeArtwork: React.FC<{ flavour: CupcakeFlavour }> = ({ flavour }) => {
  return (
    <div className="aspect-square w-full bg-[#EFE6D8] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-44 h-44 transition-transform duration-500 ease-out group-hover:scale-105"
        role="img"
        aria-label={`${flavour.name} handcrafted cupcake illustration`}
      >
        <circle cx="110" cy="112" r="82" fill="#F5EFE5" stroke="#B99A7B" strokeWidth="1" strokeDasharray="3 4" />
        {/* Cupcake wrapper */}
        <path
          d="M64 128H156L144 176C143 180 139.5 183 135 183H85C80.5 183 77 180 76 176L64 128Z"
          fill={flavour.spongeTone}
          stroke="#382419"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M80 130L87 181" stroke="#382419" strokeOpacity="0.32" strokeWidth="1.5" />
        <path d="M99 130L102 182" stroke="#382419" strokeOpacity="0.32" strokeWidth="1.5" />
        <path d="M121 130L118 182" stroke="#382419" strokeOpacity="0.32" strokeWidth="1.5" />
        <path d="M140 130L133 181" stroke="#382419" strokeOpacity="0.32" strokeWidth="1.5" />

        {/* Swirled Buttercream */}
        <path
          d="M57 123C57 110 68 101 82 100C81 86 92 74 109 74C126 74 139 85 138 100C152 101 163 110 163 123C163 130 157 134 150 134H70C63 134 57 130 57 123Z"
          fill={flavour.frostingTone}
          stroke="#382419"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M72 117C88 112 132 112 148 117"
          stroke="#B99A7B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M84 96C98 92 122 92 135 96"
          stroke="#B99A7B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M108 74C108 62 117 55 125 57C119 63 121 69 124 75"
          fill={flavour.frostingTone}
          stroke="#382419"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Garnish Variations */}
        {flavour.garnish === "chips" && (
          <g fill="#382419">
            <circle cx="88" cy="107" r="3.2" />
            <circle cx="110" cy="88" r="3.4" />
            <circle cx="131" cy="108" r="3" />
            <circle cx="99" cy="121" r="2.8" />
            <circle cx="122" cy="120" r="3.1" />
          </g>
        )}
        {flavour.garnish === "berry" && (
          <g>
            <circle cx="103" cy="64" r="8" fill="#8C3D3D" stroke="#382419" strokeWidth="1.5" />
            <circle cx="117" cy="66" r="7" fill="#A64B4B" stroke="#382419" strokeWidth="1.5" />
            <circle cx="110" cy="56" r="6.5" fill="#76513B" stroke="#382419" strokeWidth="1.5" />
          </g>
        )}
        {flavour.garnish === "caramel" && (
          <path
            d="M76 112C88 103 98 119 110 107C121 96 132 118 143 108"
            stroke="#76513B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        )}
        {flavour.garnish === "duo" && (
          <g>
            <path d="M110 74V133" stroke="#76513B" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="96" cy="108" r="3" fill="#382419" />
            <circle cx="124" cy="108" r="3" fill="#B99A7B" />
          </g>
        )}
        {flavour.garnish === "cocoa" && (
          <g fill="#76513B">
            <circle cx="93" cy="103" r="1.8" />
            <circle cx="104" cy="91" r="1.6" />
            <circle cx="116" cy="93" r="1.9" />
            <circle cx="127" cy="105" r="1.7" />
            <circle cx="110" cy="112" r="2" />
            <circle cx="98" cy="116" r="1.6" />
            <circle cx="122" cy="117" r="1.8" />
          </g>
        )}
      </svg>
      <span className="mt-1 font-serif italic text-xs tracking-wide text-[#76513B]">
        Mimi K. Patisserie Sketch
      </span>
    </div>
  );
};
