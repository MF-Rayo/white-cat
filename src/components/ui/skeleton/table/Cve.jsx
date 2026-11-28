import Bone from "@/components/ui/skeleton/Skeleton"

const COLS = "grid grid-cols-[4rem_1.6fr_1fr_1.15fr_1.6fr_1fr_1fr_1.6fr_1.5fr] items-center"

const HEAD = ["w-8", "w-16", "w-16", "w-28", "w-16", "w-16", "w-28", "w-36"]

export function TableCveSkeleton({ searchable, rows = 6 }) {
  return (
    <div className="card-metricui">

      {searchable && <Bone className="h-10 mb-4" />}

      <div className={`${COLS} h-12 border-b border-(--border)`}>
        <span />
        {HEAD.map((w, i) => (
          <Bone key={i} className={`h-3 ${w}`} />
        ))}
      </div>

      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className={`${COLS} h-21 border-b border-(--border)`}>
          <Bone className="h-3 w-3 ml-6" />                      
          <Bone className="h-4 w-36" />                          
          <Bone className="h-4 w-8" />                           
          <Bone className="h-6 w-18 rounded-full" /> 
          <Bone className="h-6 w-18 rounded-full" /> 
          <Bone className="h-6 w-18 rounded-full" /> 
          <Bone className="h-6 w-18 rounded-full" /> 
          <Bone className="h-6 w-18 rounded-full" />             
          <div className="flex flex-col gap-2">                  
            <Bone className="h-4 w-36" />
            <Bone className="h-3 w-32" />
          </div>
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