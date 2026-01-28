import Link from 'next/link';

const codeSample = `# create a new Abdul Salam project
abdul-salam create my-portfolio

# specify a template
abdul-salam create my-admin --template dashboard

# generate inside current folder
abdul-salam create . --template landing`;

export default function HomePage() {
  return (
    <main>
      <div className="section-title">CLI TOOLING</div>
      <h1>Abdul Salam CLI</h1>
      <p>
        A modern scaffolding tool that spins up polished Abdul Salam-flavoured web projects in seconds.
        Ship a landing page, dashboard, or starter app with zero hassle—right from your terminal.
      </p>

      <section>
        <h2>Instant Scaffolding</h2>
        <p>
          Run the CLI to create a fully wired project with responsive layouts, color tokens, and sensible defaults.
          Pick from curated templates or roll with the interactive mode to customise content blocks, pages, and
          component packs.
        </p>
        <pre>{codeSample}</pre>
      </section>

      <section>
        <h2>What You Get</h2>
        <ul>
          <li>• Production-ready Next.js structure that deploys straight to Vercel</li>
          <li>• Tailwind-styled sections tuned for Abdul Salam branding</li>
          <li>• Type-safe config with generated metadata and deployment scripts</li>
          <li>• Optional UI presets for landing pages, dashboards, and portfolio sites</li>
        </ul>
        <div className="button-row">
          <Link href="https://www.npmjs.com/package/abdul-salam-cli" target="_blank" rel="noreferrer">
            npm Package
          </Link>
          <Link href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub Repo
          </Link>
        </div>
      </section>

      <section>
        <h2>Preview</h2>
        <div className="cli-preview">
          <div>
            <span className="cli-prompt">➜</span> abdul-salam create my-site
          </div>
          <div className="cli-output">
            ✔ Template: landing
            <br />
            ✔ Colour palette: oasis
            <br />
            ✔ CMS: local content
            <br />
            → Project created at my-site
            <br />
            → Next steps: cd my-site && npm install && npm run dev
          </div>
        </div>
      </section>
    </main>
  );
}
