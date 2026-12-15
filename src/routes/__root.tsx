import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteFooter, SiteHeader } from "@/components/site/chrome";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 pt-20">
      <div className="ornate-panel rune-corners max-w-lg p-10 text-center">
        <p className="eyebrow justify-center">Lost record</p>
        <h1 className="mt-4 text-7xl font-bold text-gold">404</h1>
        <h2 className="mt-4 text-xl text-foreground">This page was erased</h2>
        <p className="mt-3 text-sm text-muted-foreground">The university has no record of the page you requested.</p>
        <Link to="/" className="btn-primary mt-7">Return to campus</Link>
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
    <div className="flex min-h-screen items-center justify-center bg-background px-4 pt-20">
      <div className="ornate-panel max-w-md p-10 text-center">
        <p className="eyebrow justify-center">A curse interfered</p>
        <h1 className="mt-4 text-2xl text-foreground">This record could not be opened</h1>
        <p className="mt-3 text-sm text-muted-foreground">Try the page again or return to the university entrance.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-primary">Try again</button>
          <Link to="/" className="btn-secondary">Return home</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PASS OR PERISH | Official Game Website" },
      { name: "description", content: "Enter the cursed university of PASS OR PERISH, a 2D fantasy RPG of knowledge, magic, and survival." },
      { name: "author", content: "PASS OR PERISH Team" },
      { name: "theme-color", content: "#100b18" },
      { property: "og:title", content: "PASS OR PERISH | Official Game Website" },
      { property: "og:description", content: "Enter the cursed university of PASS OR PERISH, a 2D fantasy RPG of knowledge, magic, and survival." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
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
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootContent() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <>
      <a href="#main-content" className="fixed top-2 left-2 z-50 -translate-y-20 bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0">Skip to content</a>
      <SiteHeader />
      <main id="main-content" key={location.pathname} className="page-enter min-h-screen">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <RootContent />
    </QueryClientProvider>
  );
}
