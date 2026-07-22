import { ReactNode } from "react";

interface AuroraBackgroundProps {
  children: ReactNode;
  className?: string;
  color?: "orange" | "green";
}

export default function AuroraBackground({ children, className = "", color = "orange" }: AuroraBackgroundProps) {
  const isOrange = color === "orange";
  const c1 = isOrange ? "rgba(243, 107, 33, 0.35)" : "rgba(114, 184, 92, 0.35)";
  const c2 = isOrange ? "rgba(243, 107, 33, 0.25)" : "rgba(30, 93, 53, 0.25)";
  const c3 = isOrange ? "rgba(255, 140, 50, 0.2)" : "rgba(114, 184, 92, 0.2)";
  const c4 = isOrange ? "rgba(200, 80, 20, 0.2)" : "rgba(16, 185, 129, 0.2)";

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="aurora-container absolute inset-0 opacity-70">
          <div className="aurora aurora-1" style={{ background: `radial-gradient(circle, ${c1} 0%, transparent 60%)` }} />
          <div className="aurora aurora-2" style={{ background: `radial-gradient(circle, ${c2} 0%, transparent 60%)` }} />
          <div className="aurora aurora-3" style={{ background: `radial-gradient(circle, ${c3} 0%, transparent 60%)` }} />
          <div className="aurora aurora-4" style={{ background: `radial-gradient(circle, ${c4} 0%, transparent 60%)` }} />
        </div>
      </div>
      <div className="relative z-10">{children}</div>

      <style>{`
        .aurora-container { filter: blur(100px); transform: translateZ(0); }
        .aurora {
          position: absolute; width: 80vw; height: 80vw; border-radius: 50%;
          mix-blend-mode: normal;
          animation: auroraFloat 25s ease-in-out infinite alternate;
        }
        .aurora-2 { animation-delay: -7s; animation-duration: 25s; }
        .aurora-3 { animation-delay: -14s; animation-duration: 22s; }
        .aurora-4 { animation-delay: -21s; animation-duration: 28s; }
        @keyframes auroraFloat {
          0% { transform: translate(0, 0) scale(1) rotate(0deg); }
          25% { transform: translate(8%, 4%) scale(1.1) rotate(90deg); }
          50% { transform: translate(-5%, 8%) scale(0.9) rotate(180deg); }
          75% { transform: translate(4%, -3%) scale(1.05) rotate(270deg); }
          100% { transform: translate(-2%, 5%) scale(1.0) rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
