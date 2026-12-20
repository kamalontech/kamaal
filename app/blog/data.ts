import {readdirSync,readFileSync} from "node:fs";
import {join} from "node:path";
export type Post={slug:string;title:string;description:string;tip:string;category:string;date:string;featuredImage:string;relatedService:string;draft?:boolean;body:string};
const directory=join(process.cwd(),"content","posts");
export const posts:Post[]=readdirSync(directory).filter(f=>f.endsWith(".json")).map(filename=>{const p=JSON.parse(readFileSync(join(directory,filename),"utf8"));return {...p,slug:filename.slice(0,-5),tip:p.description} as Post}).filter(p=>!p.draft).sort((a,b)=>b.date.localeCompare(a.date)||a.title.localeCompare(b.title));
