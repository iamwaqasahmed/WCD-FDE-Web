import { SavedMark } from "@/components/ui/SavedMark";

export function WriteStatus({ error, saved }: { error: string; saved: boolean }) {
  if (error) {
    return (
      <p className="mt-3 text-sm text-clay" role="alert">
        {error}
      </p>
    );
  }
  if (saved) {
    return (
      <p className="mt-3">
        <SavedMark show />
      </p>
    );
  }
  return null;
}
