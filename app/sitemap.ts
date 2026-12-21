import type {MetadataRoute} from "next";
import {services,hubs,collections,caseStudies,servicePath,workPath} from "./service-data";
import {posts} from "./blog/data";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap {const root="https://kamaal.com.au";return ["/","/work/","/ventures/","/about/","/contact/","/blog/",...hubs.map(s=>servicePath(s.slug)),...services.map(s=>servicePath(s.slug)),...caseStudies.map(s=>workPath(s.slug)),...collections.map(s=>workPath(s.slug)),...posts.map(p=>"/blog/"+p.slug+"/")].map(path=>({url:root+path}))}
