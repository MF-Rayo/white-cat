import Bone from "@/components/ui/skeleton/Skeleton"

export function AreaChartSkeleton({ height = 300 }) {
  return (
    <div className="card-metricui">

      <Bone className="h-3 w-32 mb-6" />

      <div className="flex gap-3" style={{ height }}>
        
        <div className="flex flex-col justify-between py-1">
          {Array.from({ length: 6 }, (_, i) => (
            <Bone key={i} className="h-3 w-7" />
          ))}
        </div>

        <div className="relative flex-1">

          <div className="absolute inset-0 flex flex-col justify-between py-1.5">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="border-t border-dashed border-(--skeleton) opacity-60" />
            ))}
          </div>

          <svg
            viewBox="0 0 700 300"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full animate-pulse text-(--skeleton)"
          >
            <path
              d="M0 20 C 90 40, 150 110, 230 170
                 S 330 180, 400 150
                 S 480 190, 520 150
                 S 600 20, 640 20
                 S 690 200, 700 290
                 L 700 300 L 0 300 Z"
              fill="currentColor"
              opacity="0.7"
            />
          </svg>
        </div>
      </div>

      <div className="flex justify-between pt-3 pl-10">
        {Array.from({ length: 7 }, (_, i) => (
          <Bone key={i} className="h-3 w-10" />
        ))}
      </div>
    </div>
  )
}