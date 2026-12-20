import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = { title: "My Work — Website & eCommerce Projects | kamaal", description: "Explore selected client web design, Next.js, WordPress, Shopify and SEO projects by Kamal Khanal in Sydney.", alternates: { canonical: "https://kamaal.com.au/work/" } };
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "work.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }

