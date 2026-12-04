export { initHotjar } from "./initHotjar";
export { identifyHotjarUser } from "./identifyHotjarUser";
export { tagHotjarRecording } from "./tagHotjarRecording";
export { triggerHotjarEvent } from "./triggerHotjarEvent";
export { trackHotjarPageView } from "./trackHotjarPageView";
export { stopHotjarRecording } from "./stopHotjarRecording";
export { hotjarTrackFormSubmission } from "./hotjarTrackFormSubmission";
export { hotjarTrackCTAClick } from "./hotjarTrackCTAClick";
export { hotjarTrackFeatureUsage } from "./hotjarTrackFeatureUsage";
export { hotjarTrackError } from "./hotjarTrackError";
declare global {
  interface Window {
    hj?: ((_command: string, ..._args: unknown[]) => void) & { q?: unknown[][] };
    _hjSettings?: {
      hjid: number;
      hjsv: number;
    };
  }
}
