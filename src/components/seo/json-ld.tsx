import { serializeJsonLd } from '@/lib/schema';

interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Server-rendered JSON-LD script component using safe `<` escaping (`\u003c`)
 * to prevent script-tag injection.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
