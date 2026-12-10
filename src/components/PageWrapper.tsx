/**
 * PageWrapper — shared centered layout container.
 * Applies the consistent 60% width with 20% gutters on each side,
 * used on every page and subpage.
 */

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageWrapper({ children, className = "" }: PageWrapperProps) {
  return (
    <div className={`w-[60%] mx-auto ${className}`}>
      {children}
    </div>
  );
}
