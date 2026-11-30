type BlogContentProps = {
  content: string;
};

export function BlogContent({ content }: BlogContentProps) {
  const html = content.replace(
    /<script\b[^>]*>[\s\S]*?<\/script>/gi,
    ""
  );

  return (
    <article
      className="cms-content"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}