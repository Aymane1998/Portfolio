type SectionTitleProps = {
  index: string;
  title: React.ReactNode | string;
  label: string;
};

export function SectionTitle({ index, title, label }: SectionTitleProps) {
  return (
    <div className="mb-10">
      <p className="mb-2.5 font-mono text-[13px] text-accent">
        {index}. {label}
      </p>
      <h2 className="font-display text-4xl leading-tight tracking-tight md:text-[40px]">
        {title}
      </h2>
    </div>
  );
}
