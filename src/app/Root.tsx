import { useEffect, type ComponentType } from "react";
import FleetPage from "./fleet/FleetPage";
import { ContactPage, DeleteAccountPage, DeleteDataPage, FaqPage, FeedbackPage, NotFoundPage, PrivacyPage, RefundsPage, TermsPage } from "./pages";
import AboutPage from "./site/AboutPage";
import DownloadsPage from "./site/DownloadsPage";
import HomePage from "./site/HomePage";
import HowItWorksPage from "./site/HowItWorksPage";
import { PageLayout } from "./site/Layout";
import PartnerPage from "./site/PartnerPage";
import RidersPage from "./site/RidersPage";
import { usePath } from "../lib/routing";

/* Every route renders inside one PageLayout: the same header and footer on every page (DESIGN.md). */
const ROUTES: Record<string, ComponentType> = {
  "/": HomePage,
  "/how-it-works": HowItWorksPage,
  "/partner": PartnerPage,
  "/riders": RidersPage,
  "/downloads": DownloadsPage,
  "/about": AboutPage,
  "/faq": FaqPage,
  "/fleet": FleetPage,
  "/contact": ContactPage,
  "/feedback": FeedbackPage,
  "/terms": TermsPage,
  "/privacy": PrivacyPage,
  "/delete-account": DeleteAccountPage,
  "/delete-data": DeleteDataPage,
  "/refunds": RefundsPage,
};

export default function Root() {
  const path = usePath();
  const Page = ROUTES[path] ?? NotFoundPage;

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  return (
    <PageLayout path={path} cta={path === "/partner" ? "apply" : path === "/riders" ? "ride" : "waitlist"}>
      <Page />
    </PageLayout>
  );
}
