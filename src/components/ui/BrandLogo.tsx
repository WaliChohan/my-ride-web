import Image from "next/image";

type BrandLogoProps = {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
  tone?: "studio" | "dark";
  variant?: "studio" | "dark";
};

const sizes = {
  sm: "w-[112px]",
  md: "w-[164px]",
  lg: "w-[min(76vw,360px)]",
};

export function BrandLogo({ size = "md", showTagline = false, className = "", tone = "studio", variant }: BrandLogoProps) {
  const isDark = (variant ?? tone) === "dark";
  return (
    <span className={`inline-flex flex-col items-center ${className}`}>
      <span className={isDark ? "rounded-xl bg-white/95 px-2.5 py-1.5 shadow-md" : ""}>
        <span className={`relative block aspect-[2.92/1] overflow-hidden ${sizes[size]}`}>
          <Image
            src="/images/myride-logo.png"
            alt={showTagline ? "MyRide — Go Everywhere | Move Anything" : "MyRide"}
            fill
            priority={size === "lg"}
            sizes={size === "lg" ? "360px" : size === "md" ? "164px" : "112px"}
            className="object-cover object-center mix-blend-multiply contrast-125"
          />
        </span>
      </span>
      {showTagline && (
        <span className={`mt-1 font-accent text-[7px] font-bold uppercase tracking-[0.13em] sm:text-[8px] ${isDark ? "text-[#A1A1AA]" : "text-[#646873]"}`}>
          <span className="text-[#FF4D00]">Go Everywhere</span><span className="px-1 text-[#FF4D00]">|</span><span>Move Anything</span>
        </span>
      )}
    </span>
  );
}
