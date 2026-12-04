/**
 * Single source of truth for how each activity kind looks and behaves.
 * @module components/activity/kindMeta
 */

import ArticleIcon from "@mui/icons-material/Article";
import CallSplitIcon from "@mui/icons-material/CallSplit";
import CancelIcon from "@mui/icons-material/Cancel";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlined";
import CommitIcon from "@mui/icons-material/Commit";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlined";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import ForkRightIcon from "@mui/icons-material/ForkRight";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import MergeIcon from "@mui/icons-material/Merge";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

import type { ActivityKind, KindMeta } from "./types";

/** Display metadata for every kind, in the order the filter chips appear. */
export const KIND_META: Record<ActivityKind, KindMeta> = {
  "pr-merge": { label: "PR merged", Icon: MergeIcon, color: "success", defaultVisible: true },
  release: { label: "Release", Icon: RocketLaunchIcon, color: "secondary", defaultVisible: true },
  "npm-publish": { label: "npm publish", Icon: Inventory2Icon, color: "warning", defaultVisible: true },
  "blog-post": { label: "Blog post", Icon: ArticleIcon, color: "secondary", defaultVisible: true },
  push: { label: "Push", Icon: CommitIcon, color: "primary", defaultVisible: true },
  "pr-open": { label: "PR opened", Icon: CallSplitIcon, color: "info", defaultVisible: true },
  "issue-open": { label: "Issue opened", Icon: ErrorOutlineIcon, color: "warning", defaultVisible: true },
  "pr-close": { label: "PR closed", Icon: CancelIcon, color: "default", defaultVisible: false },
  "issue-close": { label: "Issue closed", Icon: TaskAltIcon, color: "default", defaultVisible: false },
  "issue-comment": { label: "Comment", Icon: ChatBubbleOutlineIcon, color: "default", defaultVisible: false },
  fork: { label: "Fork", Icon: ForkRightIcon, color: "default", defaultVisible: false },
  star: { label: "Star", Icon: StarBorderIcon, color: "default", defaultVisible: false },
  other: { label: "Other", Icon: FiberManualRecordIcon, color: "default", defaultVisible: false },
};

/** Every kind, in chip order. */
export const ALL_KINDS = Object.keys(KIND_META) as ActivityKind[];
