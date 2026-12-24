/** One step of a timeline: a label, a dot on the line (filled for the current step), and what happened. Goes in an <ol>. */
export default function TimelineStep({label, current, className = "", children}) {
  return (
    <li className={`group relative grid gap-x-16 pl-9 last:pb-0 md:grid-cols-[150px_1fr] md:pl-0 ${className}`}>
      <p className="font-medium text-accent">{label}</p>
      {children}
      {/* The line and its dots */}
      <span aria-hidden="true" className="absolute top-3 -bottom-3 left-[7px] w-0.5 bg-line group-last:hidden md:left-[181px]"/>
      <span aria-hidden="true" className={`absolute top-1.5 left-0 size-4 rounded-full border-2 border-accent md:left-[174px] ${current ? "bg-accent" : "bg-paper"}`}/>
    </li>
  );
}
