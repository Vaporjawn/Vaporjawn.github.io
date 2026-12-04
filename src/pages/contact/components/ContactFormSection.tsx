/**
 * @module pages/contact/components/ContactFormSection
 * @description
 * Form section wrapper component for Contact page.
 * Provides title, description, and contains the ContactForm component.
 *
 * @example
 * ```tsx
 * import { ContactFormSection } from './components';
 *
 * <ContactFormSection />
 * ```
 */

import React from "react";
import { Box } from "@mui/material";
import ContactForm from "../../../components/contact/ContactForm";
import { ContactSectionHeading } from "./ContactSectionHeading";

/**
 * ContactFormSection Component
 *
 * Wraps the ContactForm component with section title and description.
 * Provides consistent styling and layout for the form section.
 *
 * @component
 * @returns {JSX.Element} Rendered form section
 *
 * @example
 * ```tsx
 * <ContactFormSection />
 * ```
 */
export const ContactFormSection: React.FC = () => (
  <Box component="section" sx={{ mb: { xs: 4, md: 5 } }}>
    <ContactSectionHeading
      title="Send Me a Message"
      subtitle="Fill out the form below and I'll get back to you within 24-48 hours."
    />
    <Box sx={{ maxWidth: 800, mx: "auto" }}>
      <ContactForm />
    </Box>
  </Box>
);
