export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-tag px-2.5 py-1 font-mono text-xs text-fg-subtle">
      {children}
    </span>
  );
}
