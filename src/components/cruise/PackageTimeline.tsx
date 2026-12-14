import { CruiseTimelineStep } from "@/data/cruisePackages";

interface PackageTimelineProps {
  steps: CruiseTimelineStep[];
}

const PackageTimeline = ({ steps }: PackageTimelineProps) => {
  return (
    <ol className="relative space-y-6 border-l-2 border-primary/40 pl-6 ml-3">
      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[35px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-sm"
          >
            {index + 1}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-foreground mb-1">
            {step.title}
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {step.detail}
          </p>
        </li>
      ))}
    </ol>
  );
};

export default PackageTimeline;

