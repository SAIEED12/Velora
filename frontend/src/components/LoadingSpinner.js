export default function LoadingSpinner({ fullPage = false, size = "md" }) {
  const sizeClasses = {
    sm: "w-6 h-6 border-2",
    md: "w-12 h-12 border-3",
    lg: "w-20 h-20 border-4"
  };

  const spinner = (
    <div className="relative flex flex-col items-center justify-center gap-4">
      <div className={`${sizeClasses[size]} border-t-[var(--accent-primary)] border-r-[var(--accent-primary)] border-b-transparent border-l-transparent rounded-full animate-spin`}></div>
      {fullPage && (
        <span className="heading-playfair text-xl font-bold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-gold)] text-transparent bg-clip-text animate-pulse">
          Velora
        </span>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-primary)]/90 backdrop-blur-sm">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4">
      {spinner}
    </div>
  );
}
