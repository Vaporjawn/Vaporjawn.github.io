import { installPromptState } from "./installPromptState";
import type { BeforeInstallPromptEvent } from "./BeforeInstallPromptEvent";

/**
 * Listens for the browser's `beforeinstallprompt` event and keeps it so the install prompt can be shown later from a button.
 */
export const setupInstallPrompt = () => {
  window.addEventListener("beforeinstallprompt", (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later
    installPromptState.deferredPrompt = e as BeforeInstallPromptEvent;
  });
};
