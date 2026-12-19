import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {collections,getCase,workPath} from "../../service-data";
import {Breadcrumbs,ProjectCard,ServiceCards,CTA,JsonLd} from "../../service-components";
type Props={params:Promise<{collection:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return collections.map(x=>({collection:x.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {collection}=await params;const c=collections.find(x=>x.slug===collection);if(!c)return {};const first=getCase(c.cases[0]);return {title:c.title+" | kamaal",description:c.intro,alternates:{canonical:"https://kamaal.com.au"+workPath(c.slug)},openGraph:{title:c.title,description:c.intro,url:"https://kamaal.com.au"+workPath(c.slug),images:first?[first.image]:[]}}}
export default async function Page({params}:Props){const {collection}=await params;const c=collections.find(x=>x.slug===collection);if(!c)notFound();const trail=[{name:"Home",href:"/"},{name:"My Work",href:"/work/"},{name:c.name,href:workPath(c.slug)}];return <main className="shell service-page" id="main"><Breadcrumbs items={trail}/><JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:trail.map((x,i)=>({"@type":"ListItem",position:i+1,name:x.name,item:"https://kamaal.com.au"+x.href}))}}/><header className="page-intro"><h1>{c.title}</h1><p className="lead">{c.intro}</p></header><div className="service-card-grid">{c.cases.map(slug=><ProjectCard key={slug} slug={slug}/>)}</div><section className="service-related"><h2>Relevant services</h2><ServiceCards slugs={c.related}/></section><CTA/></main>}
