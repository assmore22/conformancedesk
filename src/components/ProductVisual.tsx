
export type PreviewCriterion = {
  code: string;
  title: string;
  description: string;
  status: 'critical' | 'review' | 'verified';
};

type Props = {
  evidence: number;
  reviews: number;
  disputes: number;
  confidence: number;
  criterion: PreviewCriterion;
  started: boolean;
  onStart: () => void;
};

export function ProductVisual({ evidence, reviews, disputes, confidence, criterion, started, onStart }: Props) {
  return <div className={started ? 'service-preview application-started' : 'service-preview'}>
    <header>
      <span className="preview-logo"><i className="fa-solid fa-landmark" /> Public service</span>
      <nav><b>Services</b><span>Guidance</span><span>Contact</span></nav>
    </header>
    <main>
      <small>{started ? 'APPLICATION IN PROGRESS' : 'APPLICATION STATUS'}</small>
      <h2>{started ? 'Identity check is ready' : 'Apply for a public service'}</h2>
      <p>{started
        ? 'The preview is now testing its first focusable step against the selected criterion.'
        : 'Verified content and controls are checked against the selected accessibility criterion.'}</p>
      <div>
        <button type="button" onClick={onStart}>{started ? 'Restart preview' : 'Start application'}</button>
        <a href="/criteria">View requirements</a>
      </div>
      {started && <section className="preview-step" aria-live="polite">
        <span>Step 1 of 3</span>
        <label>Reference number<input aria-label="Reference number" placeholder="e.g. PS-2048" /></label>
        <button type="button" onClick={() => document.querySelector<HTMLInputElement>('.preview-step input')?.focus()}>Check focus order</button>
      </section>}
    </main>
    <aside className={'focus-overlay ' + criterion.status}>
      <span>{criterion.code}</span>
      <b>{criterion.title}</b>
      <p>{criterion.description}</p>
      <em>{confidence}% verified</em>
    </aside>
    <footer><span>{evidence} checks</span><span>{reviews} retests</span><span>{disputes} issues</span></footer>
  </div>;
}
