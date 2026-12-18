import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = {"title": "Media & presenting — Kamal Khanal | kamaal", "description": "TechNepali, SiteBaba, Kamal On Tech, Australian Dai and the James Kamal Show in development.", "alternates": {"canonical": "https://kamaal.com.au/media/"}};
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "media.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }
