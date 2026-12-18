import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = {"title": "Kamal Khanal — Sydney web developer & presenter", "description": "Explore my client work in Next.js, Shopify and WordPress, the businesses behind it and the stories I tell on camera.", "alternates": {"canonical": "https://kamaal.com.au/"}};
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "home.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }
