import { readFileSync } from "node:fs";
import { join } from "node:path";
export const metadata = {"title": "About Kamal Khanal | kamaal", "description": "From engineering in Nepal to building websites and presenting in Sydney. The person behind kamaal.", "alternates": {"canonical": "https://kamaal.com.au/about/"}};
export default function Page() { const html = readFileSync(join(process.cwd(), "content", "about.html"), "utf8"); return <div dangerouslySetInnerHTML={{ __html: html }} />; }
