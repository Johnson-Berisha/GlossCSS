import Link from "next/link";

export default function Home() {
  return (
    <div>
      <header className="gloss">
        <div className="logo">/ / / / /</div>
        <div className="links">
          <Link href="#" className="link">Home</Link>
          <Link href="#" className="link">About</Link>
          <Link href="#" className="link">Projects</Link>
        </div>
        <div className="main-links">
          <Link href="#" className="main-link g-btn gloss">Contact</Link>
        </div>
      </header>
      <div className="prototype">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis maxime consequuntur libero placeat non laudantium. Dolor illum aspernatur unde minima deserunt vel maiores et est perferendis iusto iure, fuga eveniet.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui, sit? Voluptates, obcaecati ea aliquid debitis quaerat fuga dicta hic officiis quis non repellat, assumenda reprehenderit facilis maxime at? Nesciunt, magni.
      </div>
      <div className="gloss g-card">
        <h1>GlossCSS</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit architecto hic ipsam laboriosam aut amet ab totam omnis reprehenderit quis.</p>
        <Link href="#" className="gloss g-btn cta">Call-To-Action</Link>
      </div>
    </div>
  );
}
