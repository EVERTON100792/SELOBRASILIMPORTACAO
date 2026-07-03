import React from "react";
import * as Icons from "lucide-react";

interface LucideIconProps extends React.ComponentPropsWithoutRef<"svg"> {
  name: string;
  size?: number | string;
  className?: string;
  color?: string;
}

export default function LucideIcon({ name, size = 24, className = "", color, ...props }: LucideIconProps) {
  const IconComponent = (Icons as any)[name];
  
  if (!IconComponent) {
    // Fallback icon if the requested icon is missing or misspelled
    const Fallback = Icons.HelpCircle;
    return <Fallback size={size} className={className} stroke={color} {...props} />;
  }

  return <IconComponent size={size} className={className} stroke={color} {...props} />;
}
