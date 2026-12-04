import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { toInitials } from "../functions/toInitials";

interface ProjectPreviewImageProps {
  /** Image URL (https). Without one, or when it fails to load, a gradient with the initials shows. */
  src?: string;
  title: string;
}

/**
 * 16:9 preview area at the top of a card. The box has a fixed aspect ratio, so there is no layout
 * shift while the image loads, the image is lazy loaded, and a gradient with the project's initials
 * replaces it when the image is missing or errors. The image is decorative (empty alt) because the
 * title sits directly below it.
 */
const ProjectPreviewImage: React.FC<ProjectPreviewImageProps> = ({
  src,
  title,
}) => {
  const [failedSrc, setFailedSrc] = useState<string | undefined>();
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <Box
      aria-hidden="true"
      sx={{
        aspectRatio: "16 / 9",
        width: "100%",
        flexShrink: 0,
        position: "relative",
        overflow: "hidden",
        backgroundColor: "action.hover",
        backgroundImage: (theme) =>
          `linear-gradient(135deg, ${theme.palette.vaporwave.purple}33, ${theme.palette.vaporwave.pink}33)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {showImage ? (
        <Box
          component="img"
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <Typography
          variant="h4"
          component="span"
          sx={{ fontWeight: 700, color: "text.secondary", letterSpacing: 2 }}
        >
          {toInitials(title)}
        </Typography>
      )}
    </Box>
  );
};

export default ProjectPreviewImage;
