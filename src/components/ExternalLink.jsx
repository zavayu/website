import Arrow from './Arrow.jsx';

export default function ExternalLink({ href, children, className = '', ...props }) {
  return (
    <a
      className={`text-link ${className}`.trim()}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
      <Arrow />
    </a>
  );
}
