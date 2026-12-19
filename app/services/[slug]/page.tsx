import type { Metadata } from "next";
import {notFound} from "next/navigation";
import {services,hubs,getService,getHub,getImage,servicePath} from "../../service-data";
import {posts} from "../../blog/data";
import {Breadcrumbs,ProjectCard,ServiceCards,CTA,JsonLd} from "../../service-components";
const origin="https://kamaal.com.au";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return [...services,...hubs].map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;const s=getService(slug)||getHub(slug);if(!s)return {};
 const image=getImage(s.category);const title=s.title+" | kamaal";const url=origin+servicePath(slug);
 return {title,description:s.description,alternates:{canonical:url},openGraph:{title,description:s.description,url,siteName:"kamaal",locale:"en_AU",type:"website",images:[{url:image.src,width:1120,height:630,alt:image.alt}]},twitter:{card:"summary_large_image",title,description:s.description,images:[image.src]}};
}
export default async function Page({params}:Props){
 const {slug}=await params;const service=getService(slug);const hub=getHub(slug);const s=service||hub;if(!s)notFound();
 const category=getHub(s.category)!;const image=getImage(s.category);
 const parent=s.category==="ecommerce"?[{name:"Websites",href:servicePath("websites")}]:[];
 const trail=[{name:"Home",href:"/"},...parent,...(service?[{name:category.name,href:servicePath(category.slug)}]:[]),{name:s.name,href:servicePath(s.slug)}];
 const guide=service&&posts.find(p=>p.slug===service.guide);
 const title=s.title;
 return <main id="main" className="shell service-page">
 <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:trail.map((x,i)=>({"@type":"ListItem",position:i+1,name:x.name,item:origin+x.href}))}}/>
 {service&&<JsonLd data={{"@context":"https://schema.org","@type":"Service",name:service.name,serviceType:service.name,description:service.description,url:origin+servicePath(slug),provider:{"@type":"Organization",name:"kamaal",url:origin},areaServed:{"@type":"Country",name:"Australia"}}}/>}
 <Breadcrumbs items={trail}/>
 <section className="service-hero"><div><p className="kicker">kamaal · {category.name}</p><h1>{title}</h1><p className="service-tagline">{s.headline}</p><p className="lead">{s.intro}</p><div className="actions"><a href="/contact/" className="button">Get Started ↗</a><a href="/work/" className="text-link">See My Work</a></div></div><figure className="service-hero-image"><img src={image.src} alt={image.alt} width="1120" height="630" fetchPriority="high"/><figcaption>Illustrative studio imagery</figcaption></figure></section>
 {service?<><div className="service-body-grid"><article className="service-copy"><section><h2>{service.section}</h2><p>{service.body}</p></section><section><h2>{service.exampleTitle}</h2><p>{service.example}</p></section><section><h2>Frequently asked questions</h2><div className="service-faqs">{service.faqs.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section><section className="service-reference"><h2>Helpful resource</h2><p><a href={service.source[1]}>{service.source[0]}</a>{guide&&<> · <a href={"/blog/"+guide.slug+"/"}>{guide.title}</a></>}</p></section></article><aside className="service-aside"><h2>{service.deliverableTitle}</h2><ul>{service.deliverables.map(d=><li key={d}>{d}</li>)}</ul><a className="button" href="/contact/">Discuss your project ↗</a><p>Scope, timeline and any platform fees are agreed before work starts.</p>{service.caseStudy&&<ProjectCard slug={service.caseStudy}/>}</aside></div><section className="service-related"><h2>Related services</h2><ServiceCards slugs={service.related}/></section></>:<><div className="service-copy service-hub-intro"><h2>How we can help</h2><p>{hub!.body}</p></div><section className="service-related"><h2>{hub!.name} services</h2><ServiceCards slugs={[...services.filter(x=>x.category===hub!.category).map(x=>x.slug),...(hub!.slug==="websites"?["ecommerce"]:[])]}/></section>{hub!.caseStudy&&<section className="service-hub-proof"><h2>Selected work</h2><ProjectCard slug={hub!.caseStudy}/></section>}<section className="service-related"><h2>Explore related expertise</h2><ServiceCards slugs={hub!.related}/></section></>}
 <CTA/>
 </main>
}
