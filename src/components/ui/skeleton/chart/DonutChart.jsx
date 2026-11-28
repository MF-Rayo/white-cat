import Bone from "@/components/ui/skeleton/Skeleton"

export function DonutChartSkeleton({ height = 340 }) {
  return (
    <div className="card-metricui">

      <Bone className="h-3 w-36 mb-4" />

      <div className="relative flex items-center justify-center" style={{ height }}>

        <svg viewBox="0 0 200 200" className="h-full max-h-72 animate-pulse text-(--skeleton)">
          <circle
            cx="100" cy="100" r="62"
            fill="none"
            stroke="currentColor"
            strokeWidth="34"
          />

          {[0, 150, 215, 260, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="100" y1="21" x2="100" y2="55"
              stroke="var(--background, #000)"
              strokeWidth="2"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </svg>

        <div className="absolute flex flex-col items-center gap-2">
          <Bone className="h-6 w-8" />
          <Bone className="h-3 w-10" />
        </div>

        <Bone className="absolute right-[8%] top-[34%] h-3 w-16" />
        <Bone className="absolute left-[8%]  top-[38%] h-3 w-12" />
        <Bone className="absolute left-[2%]  top-[64%] h-3 w-20" />
        <Bone className="absolute left-[24%] bottom-[4%] h-3 w-14" />
        <Bone className="absolute left-[22%] top-[18%] h-3 w-16" />
      </div>
    </div>
  )
}