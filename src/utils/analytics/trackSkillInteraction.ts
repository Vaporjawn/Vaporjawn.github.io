import { trackEvent } from "./trackEvent";

/**
 * Records a visitor interacting with a skill.
 *
 * @param skillName - Name of the skill
 */
export const trackSkillInteraction = (skillName: string): void => {
  trackEvent({
    action: "interact_skill",
    category: "Skills",
    label: skillName,
  });
};
