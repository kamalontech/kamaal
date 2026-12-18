import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = {"title": "Sydney Security & Data — Shopify development | kamaal", "description": "One storefront for retail shoppers and trade customers, with three wholesale pricing tiers.", "alternates": {"canonical": "https://kamaal.com.au/work/sydney-security-data/"}};
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "work-sydney-security-data.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }
