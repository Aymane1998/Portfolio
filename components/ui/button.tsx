import Link from "next/link";

type ButtonProps = {
  variant?: "primary" | "outline" | "ghost";
  href: string;
  children: React.ReactNode;
};

const styles = {
  primary: "bg-accent text-bg font-semibold",
  outline: "border border-border-strong text-fg font-medium",
  ghost: "text-fg-subtle font-mono text-sm",
} as const;

const EXTERNAL_PREFIXES = ["http://", "https://", "mailto:", "tel:"];

function isExternal(href: string): boolean {
  return EXTERNAL_PREFIXES.some((prefix) => href.startsWith(prefix));
}

function isFile(href: string): boolean {
  return href.endsWith(".pdf");
}

export function Button({ variant = "primary", href, children }: ButtonProps) {
  const className = `inline-flex min-h-12 items-center gap-2 rounded-[10px] px-6 text-[15px] transition-transform hover:-translate-y-0.5 ${styles[variant]}`;

  if (isExternal(href) || isFile(href)) {
    const opensNewTab = href.startsWith("http") || isFile(href);

    return (
      <a
        href={href}
        className={className}
        target={opensNewTab ? "_blank" : undefined}
        rel={opensNewTab ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
