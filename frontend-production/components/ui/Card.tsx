export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-midnight-700/50 backdrop-blur-xl border border-sage-500/30 rounded-xl p-4 ${className}`}>
      {children}
    </div>
  );
}
