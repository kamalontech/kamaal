import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = { title: "Web Design, SEO & AI Studio Sydney | kamaal", description: "kamaal is an independent Sydney digital studio helping Australian businesses with websites, eCommerce, SEO and practical AI solutions.", alternates: { canonical: "https://kamaal.com.au/" } };
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "home.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }
