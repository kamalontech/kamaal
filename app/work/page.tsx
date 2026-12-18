import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = {"title": "Web development portfolio — Kamal Khanal | kamaal", "description": "Selected client projects in Next.js, Shopify and WordPress. View my contribution to each project, download my résumé or get in touch about a role.", "alternates": {"canonical": "https://kamaal.com.au/work/"}};
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "work.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }
