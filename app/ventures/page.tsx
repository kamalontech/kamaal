import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Digital Ventures | Kamal Khanal – kamaal",
  description: "Explore Kamal Khanal's independent digital projects: SiteGuru, WebQuick, CrazyWeb and OnlyApps, spanning web development, SEO and business applications.",
  alternates: { canonical: "https://kamaal.com.au/ventures/" },
};

const ventures = [
  { name: "SiteGuru", domain: "siteguru.com.au", theme: "siteguru", category: "SEO & digital growth", description: "A digital services brand built around search visibility, website improvements and ongoing support for small businesses.", focus: "Technical SEO · Web development · Digital strategy" },
  { name: "WebQuick", domain: "webquick.com.au", theme: "webquick", category: "Subscription websites", description: "A website-as-a-service concept designed to make professional websites, hosting and ongoing maintenance more accessible to small businesses.", focus: "WordPress · Bricks · Service design" },
  { name: "CrazyWeb", domain: "crazyweb.com.au", theme: "crazyweb", category: "Accessible web design", description: "A web design brand exploring affordable, straightforward website packages for tradespeople and small businesses.", focus: "Responsive design · Landing pages · Lead generation" },
  { name: "OnlyApps", domain: "onlyapps.com.au", theme: "onlyapps", category: "Business applications", description: "A product initiative exploring custom software for everyday business workflows, including booking systems, customer management and online portals.", focus: "Application design · Business workflows · Prototyping" },
];

export default function Page() {
  return <main className="shell inside ventures-page" id="main">
    <header className="page-intro intro-split">
      <div><p className="kicker">Independent projects</p><h1>My digital <em>ventures.</em></h1></div>
      <p className="lead">Four self-directed brands that reflect my interest in building useful digital products, solving business problems and turning ideas into working websites.</p>
    </header>
    <div className="ventures-grid">
      {ventures.map(venture => <article className="venture-card" key={venture.name}>
        <div className={"venture-art venture-" + venture.theme} aria-hidden="true"><span>{venture.name}<i>.</i></span><small>{venture.domain}</small></div>
        <div className="venture-copy">
          <p className="kicker">{venture.category}</p>
          <h2>{venture.name}</h2>
          <p>{venture.description}</p>
          <p className="venture-focus">{venture.focus}</p>
          <a className="text-link" href={"https://" + venture.domain + "/"} target="_blank" rel="noopener noreferrer">Explore {venture.name} ↗</a>
        </div>
      </article>)}
    </div>
    <section className="venture-callout" aria-labelledby="current-focus">
      <div><h2 id="current-focus">My focus today is kamaal.</h2><p>These are my own ventures, separate from commissioned client projects. Some are paused or still in development. My professional work and availability are presented through kamaal.</p></div>
      <div className="actions"><a className="button" href="/work/">Explore client work ↗</a><a className="text-link" href="/contact/">Get Started ↗</a></div>
    </section>
  </main>;
}
