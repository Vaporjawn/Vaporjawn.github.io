import { useParams } from "react-router-dom";
import SEO from "../../components/SEO/SEO";
import { ERROR_CONTENT, resolveErrorStatusCode } from "./errorContent";
import { ErrorPageLayout } from "./ErrorPageLayout";

/**
 * Renders the error page for a status code given in the URL, for example
 * /error/403. Unknown codes fall back to the 404 content.
 *
 * @returns The matching error page.
 */
const ErrorStatusPage = () => {
  const { code } = useParams<{ code: string }>();
  const content = ERROR_CONTENT[resolveErrorStatusCode(code)];

  return (
    <>
      <SEO
        title={`${content.code} ${content.title} | Victor Williams`}
        description={content.description}
        noindex
      />
      <ErrorPageLayout
        code={content.code}
        title={content.title}
        description={content.description}
        actions={[
          { label: "Go Home", to: "/" },
          ...(content.code === 401 || content.code === 403
            ? [
                {
                  label: "Sign In",
                  to: "/admin/login",
                  variant: "outlined" as const,
                },
              ]
            : [
                {
                  label: "Try Again",
                  onClick: () => window.location.reload(),
                  variant: "outlined" as const,
                },
              ]),
        ]}
      />
    </>
  );
};

export default ErrorStatusPage;
