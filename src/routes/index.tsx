import { seoHead, SITE_PAGES, jsonLd, absoluteUrl } from "@/lib/seo"
import { FOOTER_SOCIAL_LINKS } from "@/content/navigation"
import { PROFILE } from "@/content/profile"
import { createFileRoute } from "@tanstack/react-router"
import { HomePage } from "@/components/home/home-page"

export const Route = createFileRoute("/")({
  head: () => ({
    ...seoHead(SITE_PAGES.home),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": absoluteUrl("/#person"),
        name: PROFILE.name,
        url: PROFILE.siteUrl,
        jobTitle: PROFILE.role,
        sameAs: FOOTER_SOCIAL_LINKS.map((link) => link.href),
        knowsAbout: PROFILE.tech,
      }),
      jsonLd({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: PROFILE.name,
        url: absoluteUrl("/"),
        inLanguage: "en",
        creator: { "@id": absoluteUrl("/#person") },
      }),
    ],
  }),
  component: HomePage,
})
