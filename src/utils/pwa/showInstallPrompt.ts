import { installPromptState } from "./installPromptState";

/**
 * Shows the saved install prompt, if the browser offered one, and clears it afterwards.
 */
export const showInstallPrompt = async () => {
  if (installPromptState.deferredPrompt) {
    installPromptState.deferredPrompt.prompt();
    const { outcome } = await installPromptState.deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);
    installPromptState.deferredPrompt = null;
  }
};
