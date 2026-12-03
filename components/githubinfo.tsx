export default function GithubInfo() {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', lineHeight: '1.6' }}>
      <p>
        For our final project, we are building an interactive, Clueless-inspired 
        digital closet and outfit selector. The site allows users to browse, upload, and 
        drag and drop tops, bottoms, etc onto a model to build 
        and customize outfits.
      </p>
      <p>
        View on GitHub:{' '}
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