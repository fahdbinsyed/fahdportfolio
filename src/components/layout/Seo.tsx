import { Helmet } from 'react-helmet-async'
import { profile, seo, socials } from '@/data/data'

export function Seo() {
  const sameAs = socials.filter((s) => s.href).map((s) => s.href)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: seo.siteUrl,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.city,
      addressCountry: profile.country,
    },
    worksFor: { '@type': 'Organization', name: profile.company },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Jain (Deemed-to-be University)' },
      { '@type': 'CollegeOrUniversity', name: 'BSA Crescent Institute of Science and Technology' },
    ],
    knowsAbout: ['C#', '.NET', 'ASP.NET Core', 'ASP.NET Web API', 'ISO 20022', 'HSM', 'React', 'Next.js', 'Oracle Database', 'Entity Framework', 'Dapper'],
    sameAs,
  }

  return (
    <Helmet>
      <html lang="en" />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords.join(', ')} />
      <link rel="canonical" href={`${seo.siteUrl}/`} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={seo.locale} />
      <meta property="og:url" content={`${seo.siteUrl}/`} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:alt" content={seo.ogImageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.ogImage} />
      <meta name="twitter:image:alt" content={seo.ogImageAlt} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  )
}
