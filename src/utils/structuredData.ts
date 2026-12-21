import { business, profiles, socialLinks, type Locale } from "../data/profile";

/** What kind of page this is, for search engines. */
export type PageKind = "home" | "projects" | "article" | "page";

export interface Crumb {
  name: string;
  path: string;
}

interface PageInfo {
  kind: PageKind;
  site: URL;
  url: string;
  title: string;
  description: string;
  locale: Locale;
  image: string;
  parent?: Crumb;
  publishedAt?: Date;
}

const university = (name: string) => ({ "@type": "CollegeOrUniversity", name });

/** One schema.org graph per page. The person and the site keep the same id everywhere. */
export function structuredData(page: PageInfo) {
  const absolute = (path: string) => new URL(path, page.site).toString();
  const home = page.locale === "it" ? "/it" : "/";
  const person = { "@id": absolute("/#person") };
  const website = { "@id": absolute("/#website") };
  const graph: object[] = [
    {
      "@type": "WebSite",
      ...website,
      url: absolute("/"),
      name: "Edoardo Balzano",
      inLanguage: ["en", "it"],
      publisher: person,
    },
    {
      "@type": "Person",
      ...person,
      name: "Edoardo Balzano",
      url: absolute("/"),
      image: absolute("/media/edoardo-balzano-portrait.webp"),
      jobTitle: "Cybersecurity engineer",
      email: `mailto:${business.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Torino", addressCountry: "IT" },
      sameAs: [socialLinks.github, socialLinks.linkedin, socialLinks.htb],
      affiliation: university("Politecnico di Torino"),
      alumniOf: [university("Università di Torino"), university("Sabancı University")],
      knowsAbout: [
        "Cybersecurity",
        "Infrastructure security",
        "Application security",
        "Network traffic analysis",
        "Docker",
        "Linux",
        "Computer networking",
      ],
    },
  ];

  const base = {
    "@id": page.url,
    url: page.url,
    name: page.title,
    description: page.description,
    inLanguage: page.locale,
    isPartOf: website,
  };

  if (page.kind === "home") {
    graph.push({ "@type": "ProfilePage", ...base, mainEntity: person });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  if (page.kind === "article" && page.publishedAt) {
    graph.push({
      "@type": "BlogPosting",
      ...base,
      headline: page.title,
      image: page.image,
      datePublished: page.publishedAt.toISOString(),
      author: person,
    });
  } else if (page.kind === "projects") {
    graph.push({
      "@type": "CollectionPage",
      ...base,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: profiles[page.locale].landing.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.summary,
            url: `${page.url}#${project.id}`,
            codeRepository: project.href,
            author: person,
          },
        })),
      },
    });
  } else {
    graph.push({ "@type": "WebPage", ...base, about: person });
  }

  const trail: Crumb[] = [
    { name: "Edoardo Balzano", path: home },
    ...(page.parent ? [page.parent] : []),
    { name: page.title, path: page.url },
  ];
  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  });

  return { "@context": "https://schema.org", "@graph": graph };
}
