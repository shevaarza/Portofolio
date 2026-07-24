type HorizonDividerProps = {
  fill?: "cloud" | "soft" | "white" | "ink" | "pale";
  flip?: boolean;
};

const fillMap: Record<NonNullable<HorizonDividerProps["fill"]>, string> = {
  cloud: "fill-cloud dark:fill-[#0B1B2E]",
  soft: "fill-cloud-soft dark:fill-[#122842]",
  white: "fill-white dark:fill-[#0B1B2E]",
  ink: "fill-ink dark:fill-[#08131F]",
  pale: "fill-sky-pale dark:fill-[#0B1B2E]",
};

// A recurring horizon-line motif that separates every section,
// standing in for a plain rule with a place where sky meets cloud.
export default function HorizonDivider({ fill = "cloud", flip = false }: HorizonDividerProps) {
  return (
    <div aria-hidden="true" className={`w-full overflow-hidden leading-[0] -mb-px ${flip ? "rotate-180" : ""}`}>
      <svg className="w-full h-[50px] md:h-[80px]" viewBox="0 0 1200 80" preserveAspectRatio="none">
        <path
          d="M0,32 C150,70 350,0 600,32 C850,64 1050,8 1200,32 L1200,80 L0,80 Z"
          className={fillMap[fill]}
        />
      </svg>
    </div>
  );
}
