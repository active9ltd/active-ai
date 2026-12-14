const capabilities = [
  { n: "01", title: "Product intelligence", text: "A clear understanding of your product, positioning and audience — before the first creative is made.", tag: "FOUNDATION" },
  { n: "02", title: "Creative production", text: "Build ad concepts, scripts, product visuals and variations in one focused studio.", tag: "MAKE" },
  { n: "03", title: "Campaign direction", text: "Bring your strongest ideas together and see where to put your next effort.", tag: "GROW" },
];

export default function Home() {
  return <main className="marketing">
    <header className="site-nav">
      <a className="wordmark" href="/" aria-label="Active Ai home"><span className="wordmark-mark">A</span>active<span className="wordmark-ai">ai</span></a>
      <nav><a href="#platform">Platform</a><a href="#workflow">How it works</a><a href="#about">Our approach</a></nav>
      <div className="site-actions"><a className="nav-login" href="/dashboard">Log in</a><a className="button button-blue" href="/dashboard">Open workspace <span>↗</span></a></div>
    </header>

    <section className="hero-editorial">
      <div className="hero-copy">
        <div className="overline"><i /> THE CREATIVE OPERATING SYSTEM</div>
        <h1>Good marketing<br/>starts with a <em>better</em><br/>way to make it.</h1>
        <p className="hero-intro">Active Ai turns the details of your product into considered creative, clear campaigns and a more confident way to grow.</p>
        <div className="hero-ctas"><a className="button button-blue" href="/dashboard">Explore the workspace <span>↗</span></a><a className="text-link" href="#workflow">See how it works <span>↓</span></a></div>
        <div className="hero-footnote"><span>01 / 03</span><span>FROM PRODUCT TO PERFORMANCE</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract Active Ai campaign workspace preview">
        <div className="art-topline"><span>ACTIVE / WORKSPACE</span><span>CREATIVE INTELLIGENCE&nbsp; ●</span></div>
        <div className="art-grid">
          <div className="art-rail"><b>01</b><span>BRIEF</span><span>02</span><span>03</span><span>04</span></div>
          <div className="art-main">
            <div className="art-label">CAMPAIGN / CONCEPT 014</div>
            <div className="art-headline">Make room<br/>for <i>better.</i></div>
            <div className="art-rule"></div>
            <div className="art-details"><span>PRODUCT STORY</span><span>CREATIVE DIRECTION</span></div>
            <div className="art-shape"><div className="shape-orbit"></div><div className="shape-core">A<span>AI</span></div><div className="shape-caption">IDEA → IMPACT</div></div>
            <div className="art-bottom"><span>ACTIVE AI / STUDIO</span><span>PREVIEW 01—04</span></div>
          </div>
        </div>
        <div className="art-index">A—01</div>
      </div>
    </section>

    <section className="manifesto" id="about"><div className="manifesto-label">A MORE THOUGHTFUL<br/>WAY TO MARKET</div><p>Less time wrestling with tools.<br/><strong>More time making work that matters.</strong></p><div className="manifesto-aside">One connected workspace for the thinking, making and learning behind modern product marketing.</div></section>

    <section className="platform-section" id="platform">
      <div className="section-intro"><div className="overline">THE ACTIVE AI PLATFORM</div><h2>Everything connected.<br/><em>Nothing overcomplicated.</em></h2></div>
      <div className="capability-list">{capabilities.map(item=><article className="capability" key={item.n}><span className="cap-number">{item.n}</span><div><span className="cap-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p></div><span className="cap-arrow">↗</span></article>)}</div>
    </section>

    <section className="workflow-section" id="workflow"><div className="workflow-heading"><div className="overline">A CLEARER WORKFLOW</div><h2>From first thought<br/>to <em>next move.</em></h2></div><div className="workflow-steps"><article><span>01 — UNDERSTAND</span><h3>Start with the product.</h3><p>Give Active Ai the context behind what you sell. Build a useful foundation for every decision that follows.</p></article><article><span>02 — CREATE</span><h3>Make the idea real.</h3><p>Shape concepts, copy and creative variations in a studio designed around the work.</p></article><article><span>03 — IMPROVE</span><h3>Learn what moves.</h3><p>Bring campaign activity and creative performance into one view. Decide what deserves more attention.</p></article></div></section>

    <section className="closing"><div className="closing-mark">A<span>AI</span></div><div><div className="overline">MAKE YOUR NEXT MOVE</div><h2>Make marketing<br/><em>more active.</em></h2><a className="button button-white" href="/dashboard">Enter Active Ai <span>↗</span></a></div><div className="closing-note">A considered workspace<br/>for ambitious brands.</div></section>
    <footer className="site-footer"><a className="wordmark" href="/"><span className="wordmark-mark">A</span>active<span className="wordmark-ai">ai</span></a><span>© 2026 ACTIVE AI</span><span>BUILT FOR THE WORK AHEAD.</span></footer>
  </main>;
}