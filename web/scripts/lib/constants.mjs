import { defaultSchema } from "rehype-sanitize";

export const WIKILINK_OR_EMBED_RE = /(!?)\[\[([^\[\]]+)\]\]/g;
export const CALLOUT_PREFIX_RE = /^\[!([a-zA-Z0-9_-]+)\][ \t]*(.*)$/;

export const CALLOUT_LABELS = {
  note: "Note",
  info: "Info",
  tip: "Tip",
  important: "Important",
  warning: "Warning",
  caution: "Caution",
  example: "Example",
};

export const SANITIZE_SCHEMA = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames || []), "aside", "figure", "figcaption"],
  attributes: {
    ...defaultSchema.attributes,
    "*": [...(defaultSchema.attributes?.["*"] || []), "className", "id"],
    a: [...(defaultSchema.attributes?.a || []), "href", "dataSlug", "dataHash", "title"],
    div: [...(defaultSchema.attributes?.div || []), "dataDiagram"],
    aside: ["className", "dataCallout"],
    img: [...(defaultSchema.attributes?.img || []), "src", "alt", "loading", "decoding"],
    code: [...(defaultSchema.attributes?.code || []), "className"],
    span: [...(defaultSchema.attributes?.span || []), "className"],
  },
  protocols: {
    ...defaultSchema.protocols,
    href: [...(defaultSchema.protocols?.href || []), "http", "https", "mailto"],
  },
};
