/**
 * Renders one or more JSON-LD objects as a script tag. Server-safe.
 * Pass a single object or an array of schema objects.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data) ? data : [data];
  return (
    <>
      {payload.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // JSON-LD is trusted, generated server-side from our own data.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
