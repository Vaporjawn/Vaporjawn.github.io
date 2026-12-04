import type { BeforeInstallPromptEvent } from "./BeforeInstallPromptEvent";

// Show install prompt
export const installPromptState: { deferredPrompt: BeforeInstallPromptEvent | null } = {
  deferredPrompt: null,
};
