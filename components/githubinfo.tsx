export default function GithubInfo() {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', lineHeight: '1.6' }}>
      <p>
        For our final project, we are building an interactive, <em>Clueless</em>-inspired 
        digital closet and outfit selector. The site allows users to browse, upload, and 
        arrange tops, bottoms, and accessories onto a central styling stage to build 
        and customize outfits dynamically in the browser.
      </p>
      <p>
        View the source code for this Next.js assignment on GitHub:{' '}
        <a 
          href="https://github.com/IsabelleAshley/nextjs-homework" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ color: '#0070f3', textDecoration: 'underline' }}
        >
          https://github.com/IsabelleAshley/nextjs-homework
        </a>
      </p>
    </div>
  );
}