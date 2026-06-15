export default function Marquee({
  text,
  className = "",
  reverse = false,
}: {
  text: string;
  className?: string;
  reverse?: boolean;
}) {
  const run = Array.from({ length: 2 }).map((_, i) => (
    <span key={i} className="shrink-0">{text}&nbsp;&nbsp;</span>
  ));
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`marquee-track ${reverse ? "rev" : ""}`}>{run}{run}</div>
    </div>
  );
}
