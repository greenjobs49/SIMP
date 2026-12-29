export type Role = "superadmin" | "editor";
export type ContentType = "post" | "page";
export type ContentStatus = "draft" | "pending" | "published";

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const slugify = (v: string) =>
  String(v)
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

/** Only a Super Admin publishes, unless editors were explicitly allowed to. */
export const canPublish = (role: Role, editorCanPublish: boolean) =>
  role === "superadmin" || editorCanPublish;

/** Editors only write posts, and what they "publish" waits for review. */
export function applyStaffRules<T extends { type?: ContentType | undefined; status?: ContentStatus | undefined }>(
  data: T,
  role: Role,
  editorCanPublish: boolean,
): T {
  const out = { ...data };
  if (role === "editor") out.type = "post";
  if (out.status === "published" && !canPublish(role, editorCanPublish)) out.status = "pending";
  return out;
}

const NAMED: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: "\u00a0",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
};

/** WordPress stores titles with codes such as &amp; so turn them back into text. */
export function decodeEntities(text: string | null | undefined): string {
  return (text ?? "").replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code.startsWith("#")) {
      const n = code[1]?.toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : match;
    }
    return NAMED[code.toLowerCase()] ?? match;
  });
}

/** Images that came from WordPress still load from the live site's uploads folder. */
export const mediaUrl = (path: string) =>
  /^https?:\/\//i.test(path) || path.startsWith("/")
    ? path
    : `https://solarismypassion.com/wp-content/uploads/${path}`;

export const postPath = (p: { slug: string; categories: { slug: string }[] }) =>
  `${p.categories[0]?.slug || "blog"}/${p.slug}`;

export const pill =
  "inline-block cursor-pointer rounded-full border-2 border-sun bg-sun px-6 py-2.5 font-extrabold text-sun-foreground no-underline transition-opacity hover:opacity-90 disabled:opacity-60";
