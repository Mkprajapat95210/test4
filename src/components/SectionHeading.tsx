export interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  styleType?: 'style-three' | 'style-left' | 'style-white' | 'style-flex';
  descriptionWidth?: 'w-sm';
}

const SectionHeading = ({ subtitle, title, description, styleType, descriptionWidth }: SectionHeadingProps) => {
  const headingClass = `section-heading ${styleType || ''}`;
  const descClass = `section-heading__desc ${descriptionWidth || ''}`;

  return (
    <div className={headingClass}>
      {subtitle && <span className="section-heading__subtitle section-bg">{subtitle}</span>}
      <h3 className="section-heading__title">{title}</h3>
      {description && <p className={descClass}>{description}</p>}
    </div>
  );
};

export default SectionHeading;