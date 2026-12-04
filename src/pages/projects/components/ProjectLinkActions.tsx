import React, { useState } from "react";
import { Box, IconButton, Tooltip } from "@mui/material";
import {
  Code,
  ContentCopy,
  GitHub,
  InfoOutlined,
  Launch,
  Check,
} from "@mui/icons-material";
import { getCopyCommand } from "../functions/getCopyCommand";
import type { UnifiedProject } from "../types/UnifiedProject";

interface ProjectLinkActionsProps {
  project: UnifiedProject;
  /** Live site or homepage, already checked for reachability by the caller. */
  siteUrl?: string;
  siteLabel: "Demo" | "Site";
  /** Opens the detail drawer; the Details button is omitted when absent. */
  onOpenDetails?: () => void;
}

/**
 * One row of icon buttons for a project: GitHub, npm, Devpost, Demo or Site, Details and a copy
 * button. Every button has a tooltip and an aria-label with the same words. The row never wraps,
 * and each button sits above a card's stretched title link so it stays independently clickable.
 */
const ProjectLinkActions: React.FC<ProjectLinkActionsProps> = ({
  project,
  siteUrl,
  siteLabel,
  onOpenDetails,
}) => {
  const [copied, setCopied] = useState(false);
  const command = getCopyCommand(project);

  /** Copies the command and shows "Copied" for two seconds; a blocked clipboard leaves the label unchanged. */
  const handleCopy = async () => {
    if (!command) return;
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buttonSx = { position: "relative", zIndex: 1 } as const;

  /** An icon button that opens an external link. */
  const renderLink = (label: string, url: string, icon: React.ReactNode) => (
    <Tooltip key={label} title={label} arrow>
      <IconButton
        size="small"
        component="a"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label}: ${project.title}`}
        sx={buttonSx}
      >
        {icon}
      </IconButton>
    </Tooltip>
  );

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "nowrap",
        alignItems: "center",
        gap: 0.25,
        width: "100%",
      }}
    >
      {project.github?.url &&
        renderLink(
          "GitHub repository",
          project.github.url,
          <GitHub fontSize="small" />
        )}
      {project.npm?.url &&
        renderLink("npm package", project.npm.url, <Code fontSize="small" />)}
      {project.devpost?.url &&
        renderLink(
          "Devpost page",
          project.devpost.url,
          <Launch fontSize="small" />
        )}
      {siteUrl &&
        renderLink(
          siteLabel === "Demo" ? "Live demo" : "Project site",
          siteUrl,
          <Launch fontSize="small" />
        )}
      <Box sx={{ flex: 1 }} />
      {command && (
        <Tooltip title={copied ? "Copied" : `Copy: ${command}`} arrow>
          <IconButton
            size="small"
            onClick={handleCopy}
            aria-label={`Copy ${command.startsWith("npm") ? "install" : "clone"} command for ${project.title}`}
            sx={buttonSx}
          >
            {copied ? (
              <Check fontSize="small" />
            ) : (
              <ContentCopy fontSize="small" />
            )}
          </IconButton>
        </Tooltip>
      )}
      {onOpenDetails && (
        <Tooltip title="Details" arrow>
          <IconButton
            size="small"
            onClick={onOpenDetails}
            aria-label={`Details: ${project.title}`}
            sx={buttonSx}
          >
            <InfoOutlined fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
};

export default ProjectLinkActions;
