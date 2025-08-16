import React from "react";
import { StatCard } from "./ui/custom/stat-card";

type StatItem = {
  value: string | number;
  title: string;
  description: string;
};

type StatsGridProps = {
  items: StatItem[];
  className?: string;
};

export function StatsGrid({ items, className = "" }: StatsGridProps) {
  return (
    <div
      className={`flex min-w-[23.4375rem] max-w-[90rem] px-20 py-30 items-center content-center gap-30 flex-wrap ${className}`}
    >
      {items.map((it, idx) => (
        <StatCard
          key={idx}
          value={it.value}
          title={it.title}
          description={it.description}
        />
      ))}
    </div>
  );
}
