
type SectionLabelProps = {
  children: string;
  className?: string;
};

function SectionLabel({
  children,
  className = "",
}: SectionLabelProps) {
  return (
    <span className={`section-label ${className}`}>
      {children}
    </span>
  );
}

export default SectionLabel;
