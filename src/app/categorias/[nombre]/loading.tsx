import { GridSkeleton } from "@/components/Skeletons";

export default function LoadingCategoria() {
  return (
    <div className="space-y-8">
      <div className="skeleton h-4 w-40 rounded" />
      <div className="space-y-2">
        <div className="skeleton h-3 w-24 rounded" />
        <div className="skeleton h-12 w-72 rounded" />
      </div>
      <GridSkeleton count={8} />
    </div>
  );
}
