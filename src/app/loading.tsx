import { Spinner } from "@/components/Skeletons";

export default function Loading() {
  return (
    <div className="grid min-h-[40vh] place-items-center">
      <Spinner label="Preparando los ingredientes…" />
    </div>
  );
}
