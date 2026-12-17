import Arrow from '../components/Arrow.jsx';

export default function NotFoundPage() {
  return (
    <main id="main" className="content-page not-found" tabIndex={-1}>
      <h1>Nothing here just yet.</h1>
      <p>That page couldn’t be found. There’s plenty to explore back home.</p>
      <a className="text-link leading-link" href="/">
        Back to home
        <Arrow direction="right" />
      </a>
    </main>
  );
}
