import SEO from "../../components/SEO/SEO";
import { ERROR_CONTENT } from "./errorContent";
import { ErrorPageLayout } from "./ErrorPageLayout";

/**
 * 404 page shown for any URL that no route matches. It does not redirect
 * automatically, so keyboard and screen reader users keep control of navigation.
 *
 * @returns The not-found page.
 */
const ErrorPage = () => {
  const { 404: content } = ERROR_CONTENT;

  return (
    <>
      <SEO
        title="404 Page Not Found | Victor Williams"
        description={content.description}
        noindex
      />
      <ErrorPageLayout
        code={content.code}
        title={content.title}
        description={content.description}
        actions={[
          { label: "Go Home", to: "/" },
          { label: "Read the Blog", to: "/blog", variant: "outlined" },
        ]}
      />
    </>
  );
};

export default ErrorPage;
