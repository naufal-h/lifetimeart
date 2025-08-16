import React from "react";

type StatCardProps = {
  value: string | number;
  title: string;
  description: string;
  className?: string;
};

export function StatCard({
  value,
  title,
  description,
  className = "",
}: StatCardProps) {
  return (
    <div
      className={`flex min-w-[14.375rem] max-w-[14.375rem] flex-col items-start gap-2 flex-[1_0_0] ${className}`}
    >
      <p className="text-[#101014] font-manrope text-[4.5rem] not-italic font-light leading-[5.4rem] tracking-[-0.05rem]">
        {value}
      </p>

      <div className="flex flex-col items-start gap-2 self-stretch">
        <p className="flex h-[1.875rem] flex-col justify-center self-stretch text-[#101014] font-manrope text-xl not-italic font-semibold leading-[1.875rem] tracking-[-0.0125rem]">
          {title}
        </p>
        <p className="text-[#3D3D47] font-manrope text-base not-italic font-normal leading-6 tracking-[-0.00625rem]">
          {description}
        </p>
      </div>
    </div>
  );
}
