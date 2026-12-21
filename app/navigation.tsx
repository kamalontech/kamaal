"use client";
import { useEffect, useRef, useState } from "react";
const items = [
  {
    "name": "Websites",
    "url": "/services/websites/",
    "groups": [
      {
        "label": "Design",
        "links": [
          {
            "name": "Web design",
            "url": "/services/web-design/"
          },
          {
            "name": "Website redesign",
            "url": "/services/website-redesign/"
          },
          {
            "name": "Responsive design",
            "url": "/services/responsive-design/"
          },
          {
            "name": "UI/UX design",
            "url": "/services/ui-ux-design/"
          },
          {
            "name": "Landing page design",
            "url": "/services/landing-page-design/"
          }
        ]
      },
      {
        "label": "Development",
        "links": [
          {
            "name": "WordPress development",
            "url": "/services/wordpress-development/"
          },
          {
            "name": "Next.js & React",
            "url": "/services/nextjs-react/"
          },
          {
            "name": "Custom web development",
            "url": "/services/custom-web-development/"
          },
          {
            "name": "Headless CMS",
            "url": "/services/headless-cms/"
          }
        ]
      },
      {
        "label": "Website care",
        "links": [
          {
            "name": "Hosting & domains",
            "url": "/services/hosting-domains/"
          },
          {
            "name": "Maintenance & support",
            "url": "/services/website-maintenance/"
          },
          {
            "name": "Performance optimisation",
            "url": "/services/performance-optimisation/"
          },
          {
            "name": "Website audits",
            "url": "/services/website-audit/"
          }
        ]
      },
      {
        "label": "eCommerce",
        "links": [
          {
            "name": "eCommerce",
            "url": "/services/ecommerce/"
          },
          {
            "name": "Shopify development",
            "url": "/services/shopify-development/"
          },
          {
            "name": "WooCommerce development",
            "url": "/services/woocommerce-development/"
          },
          {
            "name": "Wholesale & B2B",
            "url": "/services/wholesale-b2b/"
          },
          {
            "name": "Product catalogues",
            "url": "/services/product-catalogues/"
          },
          {
            "name": "Store migrations",
            "url": "/services/store-migrations/"
          },
          {
            "name": "Payment integrations",
            "url": "/services/payment-integrations/"
          }
        ]
      }
    ]
  },
  {
    "name": "Marketing",
    "url": "/services/marketing/",
    "groups": [
      {
        "label": "Search",
        "links": [
          {
            "name": "SEO strategy",
            "url": "/services/seo-strategy/"
          },
          {
            "name": "Technical SEO audits",
            "url": "/services/technical-seo-audits/"
          },
          {
            "name": "Local SEO",
            "url": "/services/local-seo/"
          },
          {
            "name": "Keyword research",
            "url": "/services/keyword-research/"
          },
          {
            "name": "AI search visibility",
            "url": "/services/ai-search-optimisation/"
          }
        ]
      },
      {
        "label": "Growth",
        "links": [
          {
            "name": "Content strategy",
            "url": "/services/content-strategy/"
          },
          {
            "name": "Analytics & reporting",
            "url": "/services/analytics-reporting/"
          },
          {
            "name": "Conversion optimisation",
            "url": "/services/conversion-optimisation/"
          },
          {
            "name": "SEO copywriting",
            "url": "/services/seo-copywriting/"
          }
        ]
      }
    ]
  },
  {
    "name": "AI",
    "url": "/services/ai/",
    "groups": [
      {
        "label": "Engineering",
        "links": [
          {
            "name": "Web applications",
            "url": "/services/web-applications/"
          },
          {
            "name": "API integrations",
            "url": "/services/api-integrations/"
          },
          {
            "name": "Business automation",
            "url": "/services/business-automation/"
          },
          {
            "name": "CRM integrations",
            "url": "/services/crm-integrations/"
          }
        ]
      },
      {
        "label": "Intelligent solutions",
        "links": [
          {
            "name": "AI-powered solutions",
            "url": "/services/ai-powered-solutions/"
          },
          {
            "name": "Digital consultancy",
            "url": "/services/digital-consultancy/"
          },
          {
            "name": "AI chatbot integration",
            "url": "/services/ai-chatbot-integration/"
          }
        ]
      }
    ]
  },
  {
    "name": "My Work",
    "url": "/work/",
    "groups": [
      {
        "label": "Portfolio",
        "links": [
          {
            "name": "All projects",
            "url": "/work/"
          },
          {
            "name": "Design & development",
            "url": "/work/design-development/"
          },
          {
            "name": "eCommerce projects",
            "url": "/work/ecommerce/"
          },
          {
            "name": "SEO case studies",
            "url": "/work/seo-case-studies/"
          },
          {
            "name": "My digital ventures",
            "url": "/ventures/"
          }
        ]
      },
      {
        "label": "Featured projects",
        "links": [
          {
            "name": "Equinox Projects",
            "url": "/work/equinox-projects/"
          },
          {
            "name": "Sydney Security & Data",
            "url": "/work/sydney-security-data/"
          },
          {
            "name": "Jono’s Party Bus",
            "url": "/work/jonos-party-bus/"
          }
        ]
      }
    ]
  },
  {
    "name": "Blog",
    "url": "/blog/",
    "groups": []
  },
  {
    "name": "Contact",
    "url": "/contact/",
    "groups": []
  }
];
export default function Navigation(){
  const [mobileOpen,setMobileOpen]=useState(false);
  const [openGroup,setOpenGroup]=useState<string|null>(null);
  const headerRef=useRef<HTMLElement>(null);
  const close=()=>{setMobileOpen(false);setOpenGroup(null)};
  useEffect(()=>{
    const outside=(e:PointerEvent)=>{if(!headerRef.current?.contains(e.target as Node))close()};
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"){close();if(headerRef.current?.contains(document.activeElement)) (document.activeElement as HTMLElement)?.blur()}};
    document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
    return ()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape)};
  },[]);
  return <><a className="skip-link" href="#main">Skip to content</a><header className="masthead agency-header" ref={headerRef}>
    <div className="shell head-inner">
      <a className="wordmark signature-wordmark" href="/" aria-label="kamaal, home"><img src="/images/kamaal-signature.webp" alt="kamaal" width={960} height={280} fetchPriority="high"/></a>
      <button className="mobile-toggle" type="button" aria-controls="agency-navigation" aria-expanded={mobileOpen} onClick={()=>{setMobileOpen(!mobileOpen);setOpenGroup(null)}}>{mobileOpen?"Close":"Menu"} <span aria-hidden="true">{mobileOpen?"×":"☰"}</span></button>
      <nav id="agency-navigation" aria-label="Main navigation" className={"nav-links mega-nav"+(mobileOpen?" mobile-open":"")}>
      {items.map((item,i)=>item.groups.length?<div className={"mega-item"+(openGroup===item.name?" is-open":"")} key={item.name}>
        <a className="mega-trigger" href={item.url} onClick={close}>{item.name}<span aria-hidden="true"/></a>
        <button type="button" className="mobile-subtoggle" aria-label={"Toggle "+item.name+" submenu"} aria-expanded={openGroup===item.name} aria-controls={"agency-panel-"+i} onClick={()=>setOpenGroup(openGroup===item.name?null:item.name)}><span aria-hidden="true"/></button>
        <div className="mega-panel" id={"agency-panel-"+i}>{item.groups.map(g=><div className="mega-column" key={g.label}><strong>{g.label}</strong>{g.links.map(l=><a key={l.url} href={l.url} onClick={close}>{l.name}<span aria-hidden="true">↗</span></a>)}</div>)}</div>
      </div>:<a key={item.name} href={item.url} onClick={close}>{item.name}</a>)}
      </nav>
      <a className="head-contact" href="/contact/" onClick={close}>Get Started</a>
    </div>
  </header></>
}

