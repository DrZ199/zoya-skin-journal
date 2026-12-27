import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import evolution2Css from "../evolution2.css?url";
import editorialSystemCss from "../editorial-system.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteFooter, SiteHeader } from "@/components/editorial";

function NotFoundComponent() {
  return (
    <div className="editorial-state">
      <div className="editorial-state-inner">
        <p className="eyebrow">PAGE NOT FOUND</p>
        <h1>404</h1>
        <h2>This page has moved on</h2>
        <p>
          The page you&apos;re looking for doesn&apos;t exist or has been moved. You can return to
          the journal, explore the skin library, or get in touch with the practice.
        </p>
        <div className="editorial-state-actions">
          <Link to="/" className="button button-dark">
            Return home
          </Link>
          <Link to="/articles" className="button button-ivory">
            Read the journal
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="editorial-state">
      <div className="editorial-state-inner">
        <p className="eyebrow">SOMETHING WENT WRONG</p>
        <h2>This page didn&apos;t load</h2>
        <p>
          Something went wrong on our end. You can try refreshing, or head back to the journal and
          try again.
        </p>
        <div className="editorial-state-actions">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="button button-dark"
          >
            Try again
          </button>
          <a href="/" className="button button-ivory">
            Return home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route, / included, sets its own page-specific metadata.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Dr. Zoya | Skin & Aesthetics Journal" },
      {
        name: "description",
        content:
          "A thoughtful journal for skin, science and self-care by Dr. Zoya Arshad, UK-certified Aesthetic Physician & Laser Specialist.",
      },
      { name: "theme-color", content: "#2d4a3e" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "Dr. Zoya" },
      { name: "author", content: "Dr. Zoya Arshad, MBBS, RMP" },
      { property: "og:title", content: "Dr. Zoya | Skin & Aesthetics Journal" },
      {
        property: "og:description",
        content:
          "Clinical perspective, considered care, and a more thoughtful relationship with your skin.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.drzoyaskinaesthetics.com/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: "https://www.drzoyaskinaesthetics.com/" },

    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "stylesheet",
        href: evolution2Css,
      },
      {
        rel: "stylesheet",
        href: editorialSystemCss,
      },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", href: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/icons/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a className="v3-skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
