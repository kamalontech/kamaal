import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = {"title": "About Kamal Khanal | kamaal", "description": "Professional experience, education and skills of Kamal Khanal, Sydney-based Web Developer & SEO Specialist.", "alternates": {"canonical": "https://kamaal.com.au/about/"}};
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "about.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }

