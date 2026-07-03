import React from "react";

interface SeloLogoProps {
  className?: string;
  size?: number;
  variant?: "light" | "dark" | "colored";
}

export default function SeloLogo({ className = "", size = 120, variant = "colored" }: SeloLogoProps) {
  // Determine color based on variant
  // Facade colors: Background dark green/gray, logo is black and white.
  // But we have: Preto (#151515), Branco (#FFFFFF), Cinza Escuro (#333333), Laranja (#F36B21)
  const fillAccent = variant === "colored" ? "#F36B21" : variant === "light" ? "#FFFFFF" : "#151515";
  const strokeColor = variant === "light" ? "#FFFFFF" : "#FFFFFF";
  const textColor = variant === "light" ? "#151515" : "#FFFFFF";
  const baseFill = variant === "light" ? "transparent" : "#151515";

  // We will build a jagged circular seal stamp SVG.
  // We can generate a perfect notched circle by creating a path of 36 jagged teeth around a circle.
  const teeth = 48;
  const outerRadius = 95;
  const innerRadius = 88;
  const centerX = 100;
  const centerY = 100;

  let pathData = "";
  for (let i = 0; i < teeth * 2; i++) {
    const angle = (i * Math.PI) / teeth;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const x = centerX + r * Math.cos(angle);
    const y = centerY + r * Math.sin(angle);
    if (i === 0) {
      pathData += `M ${x} ${y}`;
    } else {
      pathData += ` L ${x} ${y}`;
    }
  }
  pathData += " Z";

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-md"
      >
        <defs>
          {/* Paths for text curvature */}
          {/* Top text path - goes clockwise from 195deg to -15deg */}
          <path
            id="logoTextPathTop"
            d="M 28 100 A 72 72 0 0 1 172 100"
            fill="none"
          />
          {/* Bottom text path - goes clockwise along the bottom */}
          <path
            id="logoTextPathBottom"
            d="M 172 100 A 72 72 0 0 1 28 100"
            fill="none"
          />
        </defs>

        {/* Jagged outer seal circle */}
        <path
          d={pathData}
          fill={variant === "colored" ? "#151515" : baseFill}
          stroke={variant === "colored" ? "#F36B21" : fillAccent}
          strokeWidth="3.5"
          className="transition-all duration-300"
        />

        {/* Internal thin white border circle */}
        <circle
          cx="100"
          cy="100"
          r="78"
          fill="none"
          stroke={variant === "light" ? "#151515" : "#FFFFFF"}
          strokeWidth="2.5"
          strokeDasharray="4 2"
          opacity="0.9"
        />

        {/* Inner solid circle to host "BRASIL" */}
        <circle
          cx="100"
          cy="100"
          r="54"
          fill={variant === "colored" ? "#F36B21" : fillAccent}
          opacity="1"
        />

        {/* Top curved text: "SELO" */}
        <text
          fontSize="17"
          fontWeight="900"
          fill={variant === "light" ? "#151515" : "#FFFFFF"}
          letterSpacing="5"
          fontFamily="Impact, sans-serif"
        >
          <textPath href="#logoTextPathTop" startOffset="50%" textAnchor="middle">
            SELO
          </textPath>
        </text>

        {/* Central text: BRASIL */}
        <text
          x="100"
          y="108"
          fontSize="23"
          fontWeight="950"
          fill={variant === "colored" ? "#151515" : textColor}
          textAnchor="middle"
          letterSpacing="1.5"
          fontFamily="Impact, Arial, sans-serif"
          className="tracking-wider select-none"
        >
          BRASIL
        </text>

        {/* Bottom curved text: "IMPORTAÇÃO" */}
        <text
          fontSize="14.5"
          fontWeight="900"
          fill={variant === "light" ? "#151515" : "#FFFFFF"}
          letterSpacing="2.5"
          fontFamily="Impact, sans-serif"
        >
          <textPath href="#logoTextPathBottom" startOffset="50%" textAnchor="middle">
            IMPORTAÇÃO
          </textPath>
        </text>
      </svg>
    </div>
  );
}
