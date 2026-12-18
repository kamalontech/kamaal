import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = {"title": "Equinox Projects — Next.js development | kamaal", "description": "A five-page Next.js build for a Sydney construction and fit-out business.", "alternates": {"canonical": "https://kamaal.com.au/work/equinox-projects/"}};
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "work-equinox-projects.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }
