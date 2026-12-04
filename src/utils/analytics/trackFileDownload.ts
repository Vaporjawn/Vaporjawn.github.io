import { trackEvent } from "./trackEvent";

/**
 * Records a file download.
 *
 * @param fileName - Name of the downloaded file
 * @param fileType - Type of the file, for example `pdf`
 */
export const trackFileDownload = (fileName: string, fileType: string): void => {
  trackEvent({
    action: "download_file",
    category: "Downloads",
    label: `${fileName} (${fileType})`,
  });
};
