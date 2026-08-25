import { siteConfig } from "../data/siteConfig";

export default function Stats() {
  return (
    <div className="grid grid-cols-3 gap-4 md:gap-8 bg-white rounded-[16px] border border-border shadow-card px-4 py-5 md:px-8 md:py-6 md:bg-transparent md:border-0 md:shadow-none md:px-0 md:py-0">
      {siteConfig.stats.map((stat) => (
        <div key={stat.label} className="text-center md:text-left">
          <div className="text-2xl md:text-4xl font-extrabold text-primary">{stat.value}</div>
          <div className="text-xs md:text-sm text-text-secondary mt-1 font-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
