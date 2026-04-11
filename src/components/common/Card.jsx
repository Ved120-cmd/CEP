export default function Card({ children, className = '', hover = true, glow = null }) {
  const glowClasses = {
    cyan: 'shadow-[0_0_30px_rgba(34,211,238,0.08)] hover:shadow-[0_0_50px_rgba(34,211,238,0.15)] border-cyan-500/10 hover:border-cyan-500/30',
    purple: 'shadow-[0_0_30px_rgba(168,85,247,0.08)] hover:shadow-[0_0_50px_rgba(168,85,247,0.15)] border-purple-500/10 hover:border-purple-500/30',
    default: 'border-white/5 hover:border-white/10 shadow-2xl shadow-black/40',
  };

  return (
    <div
      className={`
        bg-white/[0.03] backdrop-blur-2xl rounded-2xl border
        ${glow ? glowClasses[glow] : glowClasses.default}
        ${hover ? 'transition-all duration-500 hover:bg-white/[0.05] hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ children, className = '' }) {
  return <div className={`mb-5 ${className}`}>{children}</div>;
};

Card.Body = function CardBody({ children, className = '' }) {
  return <div className={className}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className = '' }) {
  return <div className={`mt-5 pt-5 border-t border-white/5 ${className}`}>{children}</div>;
};
