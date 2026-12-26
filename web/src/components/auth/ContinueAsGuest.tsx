import { ButtonLink } from "@/components/ui/Button";
import { coursePath } from "@/content/routes";

export function ContinueAsGuest() {
  return (
    <div className="mt-4 grid gap-2">
      <ButtonLink href={coursePath} variant="quiet" className="w-full">
        Continue as guest
      </ButtonLink>
      <p className="text-sm leading-relaxed text-ink-soft">
        A guest place stays in this browser. You can create an account later and keep the same progress.
      </p>
    </div>
  );
}
