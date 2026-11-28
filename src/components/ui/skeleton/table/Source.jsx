import Bone from "@/components/ui/skeleton/Skeleton"

const COLS = "grid grid-cols-[1fr_auto] items-center gap-4 px-6"

export function TableSourceSkeleton({ rows = 5 }) {
  return (
    <div className="card-metricui">

      <Bone className="h-4 w-36 mb-4" />

      <div className={`${COLS} h-12 border-b border-(--border)`}>
        <Bone className="h-3 w-16" />
        <Bone className="h-3 w-10" />
      </div>

      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className={`${COLS} h-10 border-b border-(--border)`}>
          <Bone className="h-4 w-28" />
          <Bone className="h-4 w-6" />
        </div>
      ))}

      <div className="flex items-center justify-between px-6 pt-4">
        <Bone className="h-3 w-16" />
        <div className="flex gap-6">
          <Bone className="h-3 w-14" />
          <Bone className="h-3 w-8" />
        </div>
      </div>
    </div>
  )
}