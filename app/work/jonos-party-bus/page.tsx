import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = {"title": "Jono’s Party Bus — WordPress & local SEO | kamaal", "description": "Service pages, local search and enquiry-focused copy for a Sydney party bus operator.", "alternates": {"canonical": "https://kamaal.com.au/work/jonos-party-bus/"}};
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "work-jonos-party-bus.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }
