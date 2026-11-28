import Bone from "@/components/ui/skeleton/Skeleton"

export function KpiCardSkeleton({ sparkline = true, comparison = true }) {
  return (
    <div className="card-metricui flex flex-col justify-between gap-4 min-h-32.5">

      <Bone className="h-3 w-24" />

      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-3">
          <Bone className="h-10 w-20" />

          {comparison && (
            <div className="flex items-center gap-2">
              <Bone className="h-4 w-30" />
            </div>
          )}
        </div>

        {sparkline && <Bone className="h-10 w-24 rounded-md" />}
      </div>
    </div>
  )
}