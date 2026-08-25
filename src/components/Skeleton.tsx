export function SkeletonCard({ tall = false }: { tall?: boolean }) {
  if (tall) {
    return (
      <div className="skeleton-card-tall">
        <div className="skeleton skeleton-img-tall" />
        <div className="skeleton-card-body">
          <div className="skeleton skeleton-line w-40" />
          <div className="skeleton skeleton-line w-90" />
          <div className="skeleton skeleton-line w-60" />
        </div>
      </div>
    )
  }
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-img" />
      <div className="skeleton-card-body">
        <div className="skeleton skeleton-line w-40" />
        <div className="skeleton skeleton-line w-90" />
        <div className="skeleton skeleton-line w-60" />
      </div>
    </div>
  )
}

export function SkeletonList({
  count = 4,
  tall = false,
}: {
  count?: number
  tall?: boolean
}) {
  return (
    <div className="skeleton-list">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} tall={tall} />
      ))}
    </div>
  )
}
