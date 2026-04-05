export default function SkeletonCard({ height = "h-64" }) {
  return (
    <div
      className={`animate-pulse glass-card rounded-2xl ${height}`}
    ></div>
  );
}
