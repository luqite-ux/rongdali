export function AnimatedMetric({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={className}>
      {value}
    </span>
  );
}
