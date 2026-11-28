import Bone from "@/components/ui/skeleton/Skeleton"

const COLS = "grid grid-cols-[2rem_1fr_2.6fr_1.4fr_1.8fr_1.4fr] items-center gap-4"

export function TableIocSkeleton({ badge, searchable, rows = 5, head = 3 }) {
  return (
    <div className="card-metricui">

        {badge && (
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
                {[130, 85, 120, 110].map((w) => (
                    <Bone key={w} style={{ width: w }} className="h-5" />
                ))}
            </div>
          </div>
        )}

        {searchable && (<Bone className="h-10 rounded-md" />)}

        <div className={`${COLS} h-12 border-b border-(--border)`}>
          <span />
          {Array.from({ length: head }, (_, i) => (
            <Bone key={i} className="h-3 w-16   " />
          ))}
        </div>

        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className={`${COLS} h-18 border-b border-(--border)`}>
              <Bone className="h-3 w-3 ml-3" />
              <Bone className="h-4 w-20" />
              <Bone className="h-4 w-full max-w-62.5" />
              <Bone className="h-6 w-28" />
              <div className="flex flex-col gap-2">
                  <Bone className="h-4 w-36" />
                  <Bone className="h-3 w-32" />
              </div>
              <Bone className="h-6 w-28" />
          </div>
        ))}

        <div className="flex items-center justify-between pt-4">
          <Bone className="h-4 w-32" />
          <div className="flex gap-2">
            <Bone className="h-5 w-20" />
            <Bone className="h-5 w-8" />
          </div>
        </div>
    </div>
  )
}