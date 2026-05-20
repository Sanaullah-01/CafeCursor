type ArticleJsonLdProps = {
  title: string;
  description?: string | null;
  url: string;
  datePublished?: string;
  dateModified?: string;
  imageUrl?: string | null;
  authorName?: string | null;
};

export function ArticleJsonLd({
  title,
  description,
  url,
  datePublished,
  dateModified,
  imageUrl,
  authorName,
}: ArticleJsonLdProps) {
  const payload = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description ?? undefined,
    url,
    ...(imageUrl ? { image: [imageUrl] } : {}),
    datePublished: datePublished ?? undefined,
    dateModified: dateModified ?? undefined,
    ...(authorName
      ? {
          author: {
            "@type": "Person",
            name: authorName,
          },
        }
      : {}),
    publisher: {
      "@type": "Organization",
      name: "Blog Platform",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
