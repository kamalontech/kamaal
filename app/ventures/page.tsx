import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = {"title": "My ventures — Kamal Khanal | kamaal", "description": "How I deliver independent client work through SiteGuru, CrazyWeb and WebQuick.", "alternates": {"canonical": "https://kamaal.com.au/ventures/"}};
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "ventures.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }
