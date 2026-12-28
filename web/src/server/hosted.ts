import { isHostedEnvironment } from "./hosted-flag";
import { resolvePythonBin } from "./python-bin";

export function hostedReadOnly(): { error: string; status: number } | null {
  if (isHostedEnvironment()) {
    return {
      error:
        "This hosted site cannot run interviews or checks. Clone the course, install Python 3.12, and run the local site to finish a day.",
      status: 403,
    };
  }
  if (!resolvePythonBin()) {
    return {
      error: "Python 3.12 or newer is not available on this machine. Install it, then run the checks again.",
      status: 503,
    };
  }
  return null;
}
