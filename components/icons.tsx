export function Sparkles(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M12 3l1.5 3.5L17 8l-3.5 1.5L12 13l-1.5-3.5L7 8l3.5-1.5L12 3z" />
      <path d="M19 14l.8 1.8L21.5 17l-1.7.7L19 19.5l-.8-1.8L16.5 17l1.7-.7L19 14z" />
      <path d="M6 14l.8 1.8L8.5 17l-1.7.7L6 19.5l-.8-1.8L3.5 17l1.7-.7L6 14z" />
    </svg>
  );
}
