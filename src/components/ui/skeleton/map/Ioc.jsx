import Bone from "@/components/ui/skeleton/Skeleton"


export function MapSkeleton() {
  return (
    <div className={`bg-(--card) flex flex-col 
      rounded-(--card-radius) border border-(--border) min-h-[50vh]`}> 
      <div className="flex items-center justify-between px-4 py-3 border-b border-(--border)">
        <div className="flex items-center gap-2">
          <Bone className="h-5 w-20"/>
        </div>
      </div>
      <div className="flex-1 min-h-0"><Bone className="w-full h-full rounded-none"/></div>
    </div>
  );
}