import React, { useState } from 'react';
import { Landmark } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 via-stone-100 to-amber-100 text-stone-600 p-6 text-center ${className}`}
      >
        <Landmark className="w-8 h-8 text-amber-700 mb-2" strokeWidth={1.6} />
        <span className="text-sm font-medium text-stone-700">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export const ThanhHaPotteryIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 600 450"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-full object-cover ${className}`}
    role="img"
    aria-label="Minh họa Làng gốm Thanh Hà bên sông Thu Bồn"
  >
    <defs>
      <linearGradient id="skyPottery" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDF3DC" />
        <stop offset="65%" stopColor="#F5DBA8" />
        <stop offset="100%" stopColor="#E6BE7E" />
      </linearGradient>
      <linearGradient id="kilnBrick" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B84B2A" />
        <stop offset="100%" stopColor="#7C2D12" />
      </linearGradient>
      <linearGradient id="riverThuBon" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#1D6A68" />
        <stop offset="50%" stopColor="#2A8580" />
        <stop offset="100%" stopColor="#1A5C5A" />
      </linearGradient>
    </defs>

    <rect width="600" height="450" fill="url(#skyPottery)" />
    <circle cx="465" cy="110" r="46" fill="#FDE68A" opacity="0.9" />
    <circle cx="465" cy="110" r="68" fill="#FDE68A" opacity="0.28" />

    {/* Distant Thu Bon hills */}
    <path
      d="M0 245 Q120 190 250 230 T500 210 L600 225 L600 310 L0 310 Z"
      fill="#C69C6D"
      opacity="0.45"
    />

    {/* Thu Bon River */}
    <rect x="0" y="295" width="600" height="75" fill="url(#riverThuBon)" />
    <path d="M40 322 H170 M280 338 H440 M120 350 H260" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />

    {/* Terracotta courtyard */}
    <path d="M0 345 Q300 325 600 348 L600 450 L0 450 Z" fill="#D9B382" />
    <path d="M0 365 Q280 350 600 370 L600 450 L0 450 Z" fill="#C49A6C" />

    {/* Traditional arched brick kiln */}
    <path d="M95 348 C95 215 245 215 245 348 Z" fill="url(#kilnBrick)" />
    <path d="M110 348 C110 232 230 232 230 348" stroke="#D97742" strokeWidth="3" fill="none" opacity="0.6" />
    {/* Kiln chimney */}
    <rect x="155" y="168" width="30" height="58" rx="3" fill="#9A3412" />
    <rect x="150" y="162" width="40" height="10" rx="2" fill="#7C2D12" />
    {/* Kiln mouth */}
    <path d="M145 348 C145 304 195 304 195 348 Z" fill="#29150E" />
    <path d="M153 348 C153 322 187 322 187 348 Z" fill="#F97316" opacity="0.75" />

    {/* Drying clay pots & vases */}
    {/* Large vase */}
    <path d="M318 372 C298 345 296 312 315 292 L313 278 H347 L345 292 C364 312 362 345 342 372 Z" fill="#C25934" />
    <ellipse cx="330" cy="278" rx="17" ry="4.5" fill="#7C2D12" />
    <path d="M308 322 Q330 330 352 322" stroke="#FDBA74" strokeWidth="2" opacity="0.7" />

    {/* Medium pot */}
    <path d="M388 380 C372 360 374 334 388 320 L386 310 H414 L412 320 C426 334 428 360 412 380 Z" fill="#B44B27" />
    <ellipse cx="400" cy="310" rx="14" ry="3.5" fill="#7C2D12" />

    {/* Potter's wheel & fresh clay vase */}
    <ellipse cx="488" cy="396" rx="44" ry="12" fill="#78716C" />
    <rect x="480" y="370" width="16" height="26" fill="#57534E" />
    <ellipse cx="488" cy="370" rx="34" ry="9" fill="#A8A29E" />
    <path d="M474 368 C462 348 466 328 477 316 L475 305 H501 L499 316 C510 328 514 348 502 368 Z" fill="#D97746" />
    <ellipse cx="488" cy="305" rx="13" ry="3.5" fill="#9A3412" />

    {/* Warm hanging lantern accent */}
    <line x1="60" y1="0" x2="60" y2="75" stroke="#78350F" strokeWidth="2" />
    <ellipse cx="60" cy="95" rx="18" ry="22" fill="#DC2626" />
    <line x1="60" y1="73" x2="60" y2="117" stroke="#FCD34D" strokeWidth="1.5" />
    <rect x="52" y="72" width="16" height="5" rx="1" fill="#78350F" />
    <rect x="52" y="116" width="16" height="5" rx="1" fill="#78350F" />
  </svg>
);

export const CulinaryIllustration: React.FC<{
  type: 'com-ga' | 'banh-dap' | 'che-bap';
  className?: string;
}> = ({ type, className = '' }) => {
  if (type === 'com-ga') {
    return (
      <svg
        viewBox="0 0 600 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label="Minh họa món Cơm gà phố Hội"
      >
        <rect width="600" height="450" fill="#FBF3E4" />
        <rect x="0" y="310" width="600" height="140" fill="#E8D5B7" />
        {/* Ceramic plate */}
        <ellipse cx="300" cy="255" rx="178" ry="118" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="3" />
        <ellipse cx="300" cy="255" rx="152" ry="96" fill="#FAF9F6" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 6" opacity="0.65" />
        {/* Turmeric rice dome */}
        <path d="M185 275 C185 190 315 180 325 270 C285 292 225 294 185 275 Z" fill="#FBBF24" />
        <path d="M195 268 C205 210 295 205 312 262" stroke="#F59E0B" strokeWidth="3" strokeDasharray="4 6" opacity="0.7" />
        {/* Shredded chicken */}
        <path d="M275 235 Q330 205 395 238 Q410 278 355 292 Q295 295 275 255 Z" fill="#FDE68A" />
        <path d="M292 246 Q332 232 374 248 M302 262 Q342 250 382 266 M312 276 Q348 268 370 278" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
        {/* Vietnamese coriander & herbs */}
        <ellipse cx="348" cy="222" rx="14" ry="7" transform="rotate(-25 348 222)" fill="#15803D" />
        <ellipse cx="372" cy="226" rx="13" ry="6" transform="rotate(20 372 226)" fill="#16A34A" />
        <ellipse cx="242" cy="212" rx="12" ry="6" transform="rotate(-15 242 212)" fill="#15803D" />
        {/* Pickled papaya */}
        <path d="M225 292 Q265 310 305 296" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
        <path d="M238 302 Q272 316 300 305" stroke="#FB923C" strokeWidth="4" strokeLinecap="round" />
        {/* Dipping sauce bowl */}
        <circle cx="485" cy="145" r="46" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="3" />
        <circle cx="485" cy="145" r="34" fill="#DC2626" opacity="0.85" />
        <circle cx="478" cy="138" r="4" fill="#FDE047" />
        <circle cx="495" cy="150" r="3" fill="#FDE047" />
      </svg>
    );
  }

  if (type === 'banh-dap') {
    return (
      <svg
        viewBox="0 0 600 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label="Minh họa món Bánh đập Hến xào Cẩm Nam"
      >
        <rect width="600" height="450" fill="#F5EFE6" />
        <rect x="0" y="305" width="600" height="145" fill="#DFD3C3" />
        {/* Bamboo woven tray */}
        <circle cx="265" cy="240" r="158" fill="#D9A76A" stroke="#9A6B38" strokeWidth="6" />
        <circle cx="265" cy="240" r="142" fill="#E8C28B" stroke="#B68246" strokeWidth="2" strokeDasharray="8 6" />
        {/* Crispy rice paper halves with wet rice sheet */}
        <path d="M155 245 C155 170 250 130 335 165 L265 245 Z" fill="#F4DFB6" stroke="#B45309" strokeWidth="2.5" />
        <path d="M175 265 C185 320 285 350 355 295 L270 235 Z" fill="#F8E7C8" stroke="#B45309" strokeWidth="2.5" />
        {/* Black sesame speckles */}
        <circle cx="215" cy="195" r="2.5" fill="#292524" />
        <circle cx="245" cy="182" r="2.5" fill="#292524" />
        <circle cx="275" cy="198" r="2.5" fill="#292524" />
        <circle cx="235" cy="282" r="2.5" fill="#292524" />
        <circle cx="285" cy="295" r="2.5" fill="#292524" />
        {/* Small plate of stir-fried baby clams (hen xao) */}
        <circle cx="445" cy="250" r="88" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="3" />
        <circle cx="445" cy="250" r="72" fill="#FEF3C7" />
        <circle cx="430" cy="235" r="10" fill="#92400E" />
        <circle cx="458" cy="242" r="11" fill="#B45309" />
        <circle cx="442" cy="265" r="10" fill="#78350F" />
        <circle cx="468" cy="262" r="9" fill="#D97706" />
        <circle cx="422" cy="256" r="8" fill="#B45309" />
        {/* Herbs & peanuts */}
        <ellipse cx="448" cy="224" rx="12" ry="5" fill="#15803D" />
        <ellipse cx="466" cy="238" rx="10" ry="5" transform="rotate(35 466 238)" fill="#16A34A" />
        <circle cx="442" cy="248" r="4" fill="#FDE047" />
        <circle cx="456" cy="254" r="4" fill="#FDE047" />
        {/* Mam nem dipping bowl */}
        <circle cx="445" cy="110" r="42" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="2.5" />
        <circle cx="445" cy="110" r="31" fill="#7C2D12" />
        <circle cx="438" cy="105" r="4" fill="#EF4444" />
        <circle cx="453" cy="116" r="3.5" fill="#FACC15" />
      </svg>
    );
  }

  // che-bap
  return (
    <svg
      viewBox="0 0 600 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full object-cover ${className}`}
      role="img"
      aria-label="Minh họa món Chè bắp Cẩm Nam"
    >
      <rect width="600" height="450" fill="#F3F7F0" />
      <rect x="0" y="308" width="600" height="142" fill="#DCE6D5" />
      {/* Ceramic bowl of sweet corn dessert */}
      <ellipse cx="300" cy="315" rx="115" ry="26" fill="#0F766E" opacity="0.2" />
      <path d="M168 205 C168 305 225 332 300 332 C375 332 432 305 432 205 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
      <ellipse cx="300" cy="205" rx="132" ry="44" fill="#FEF08A" stroke="#0F766E" strokeWidth="3" />
      {/* Coconut cream swirl */}
      <path
        d="M235 205 C255 182 340 182 355 205 C365 224 265 232 252 212 C245 202 290 192 316 204"
        stroke="#FFFFFF"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.92"
      />
      {/* Sweet corn kernels */}
      <circle cx="248" cy="196" r="6" fill="#F59E0B" />
      <circle cx="272" cy="218" r="6" fill="#F59E0B" />
      <circle cx="332" cy="192" r="6" fill="#F59E0B" />
      <circle cx="348" cy="214" r="6" fill="#EAB308" />
      <circle cx="302" cy="222" r="6" fill="#F59E0B" />
      {/* Pandan leaf accent */}
      <path d="M415 245 Q475 185 520 165 Q485 225 430 260 Z" fill="#15803D" />
      <path d="M430 258 Q495 215 535 205 Q495 248 442 270 Z" fill="#16A34A" />
      {/* Ceramic spoon */}
      <path d="M145 145 L235 200" stroke="#0F766E" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="242" cy="204" rx="18" ry="11" transform="rotate(28 242 204)" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2.5" />
    </svg>
  );
};
