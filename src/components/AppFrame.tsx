
import Head from 'next/head';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { openOnchainAction, useOnchain } from '../lib/onchain';
import { contractState, project } from '../lib/project-data';
import { ProductVisual, type PreviewCriterion } from './ProductVisual';

const human = (value: string) => value.replaceAll('_', ' ').toLowerCase();
const short = (value: string) => value ? value.slice(0, 7) + '...' + value.slice(-5) : 'not available';
const routeHref = (route: string) => route === project.routes[0] ? '/' : '/' + route;
const icons = ["fa-window-maximize","fa-list-check","fa-bug","fa-wand-magic-sparkles","fa-certificate"];
type Filter = 'all' | 'critical' | 'verified';
type Viewport = 'desktop' | 'mobile';

export function AppFrame({ view = "services" }: { view?: string }) {
  const { snapshot, refreshing, refresh } = useOnchain();
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedCode, setSelectedCode] = useState('1.1.1');
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [started, setStarted] = useState(false);
  const active = snapshot.cases[0];
  const details = active ? snapshot.details[active.id] : undefined;
  const evidence = details?.evidence.length || 0;
  const reviews = details?.reviews.length || 0;
  const challenges = details?.challenges.length || 0;
  const appeals = details?.appeals.length || 0;
  const disputes = challenges + appeals;
  const confidence = Math.round((active?.confidenceBps || 0) / 100);
  const pending = (details?.challenges.filter(item => item.ruling === 'pending').length || 0)
    + (details?.appeals.filter(item => item.ruling === 'pending').length || 0);
  const records = snapshot.cases;
  const viewLabel = human(view);

  const issues = useMemo<PreviewCriterion[]>(() => [
    {
      code: '1.1.1',
      title: 'Non-text content',
      description: evidence ? evidence + ' onchain source' + (evidence === 1 ? '' : 's') + ' document the accessible alternative.' : 'No evidence source has been attached yet.',
      status: evidence ? 'verified' : 'critical',
    },
    {
      code: '1.4.3',
      title: 'Contrast minimum',
      description: confidence >= 75 ? 'Validator confidence is ' + confidence + ' percent.' : 'Validator confidence remains below the release threshold.',
      status: confidence >= 75 ? 'verified' : 'review',
    },
    {
      code: '2.1.1',
      title: 'Keyboard access',
      description: pending ? pending + ' open filing' + (pending === 1 ? '' : 's') + ' must be resolved.' : 'No open challenge or appeal blocks keyboard verification.',
      status: pending ? 'critical' : 'verified',
    },
    {
      code: '4.1.2',
      title: 'Name, role, value',
      description: reviews ? reviews + ' validator retest' + (reviews === 1 ? '' : 's') + ' recorded onchain.' : 'A validator retest has not been recorded.',
      status: reviews ? 'verified' : 'review',
    },
  ], [confidence, evidence, pending, reviews]);

  const visibleIssues = issues.filter(issue => filter === 'all' || issue.status === filter);
  const selectedIssue = issues.find(issue => issue.code === selectedCode) || issues[0];
  const setIssueFilter = (next: Filter) => {
    setFilter(next);
    const first = issues.find(issue => next === 'all' || issue.status === next);
    if (first) setSelectedCode(first.code);
  };

  return <div className="a11y-app">
    <Head><title>{project.name} | Accessibility audit studio</title><meta name="description" content={project.intro} /><link rel="icon" href="data:," /></Head>
    <header className="a11y-toolbar">
      <Link href="/" className="a11y-brand"><i className="fa-solid fa-universal-access" />{project.name}</Link>
      <div className="audit-target"><i className="fa-solid fa-globe" /><span>{active?.title || 'No service registered'}<small>WCAG conformance review</small></span></div>
      <nav>{project.routes.map((route, index) => <Link title={human(route)} className={route === view ? 'active' : ''} href={routeHref(route)} key={route}><i className={'fa-solid ' + icons[index]} /><span>{human(route)}</span></Link>)}</nav>
      <ConnectButton chainStatus="icon" showBalance={false} accountStatus="address" />
    </header>
    <main className="audit-studio">
      <aside className="issue-navigator">
        <header><div><small>{viewLabel}</small><h2>Issue navigator</h2></div><button type="button" title="Refresh audit" onClick={() => void refresh()}><i className={'fa-solid fa-rotate' + (refreshing ? ' fa-spin' : '')} /></button></header>
        <div className="issue-filter">
          {(['all', 'critical', 'verified'] as Filter[]).map(item => <button type="button" key={item} className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={() => setIssueFilter(item)}>
            {item[0].toUpperCase() + item.slice(1)}
            <span>{item === 'all' ? issues.length : issues.filter(issue => issue.status === item).length}</span>
          </button>)}
        </div>
        <ol>
          {visibleIssues.map(issue => <li className={selectedIssue.code === issue.code ? 'selected' : ''} key={issue.code}>
            <button type="button" onClick={() => setSelectedCode(issue.code)} aria-pressed={selectedIssue.code === issue.code}>
              <span>{issue.code}</span><b>{issue.title}</b><em>{issue.status}</em>
            </button>
          </li>)}
          {!visibleIssues.length && <li className="issue-empty">No {filter} criteria in the current contract state.</li>}
        </ol>
        <button type="button" className="register-service" onClick={() => openOnchainAction('create')}><i className="fa-solid fa-plus" /> Register service</button>
      </aside>
      <section className={'browser-canvas viewport-' + viewport}>
        <header>
          <span><i className="fa-solid fa-lock" /> service-preview.local</span>
          <div>
            <button type="button" className={viewport === 'desktop' ? 'active' : ''} aria-pressed={viewport === 'desktop'} title="Desktop viewport" onClick={() => setViewport('desktop')}><i className="fa-solid fa-desktop" /></button>
            <button type="button" className={viewport === 'mobile' ? 'active' : ''} aria-pressed={viewport === 'mobile'} title="Mobile viewport" onClick={() => setViewport('mobile')}><i className="fa-solid fa-mobile-screen" /></button>
          </div>
        </header>
        <div className="viewport-stage">
          <ProductVisual evidence={evidence} reviews={reviews} disputes={disputes} confidence={confidence} criterion={selectedIssue} started={started} onStart={() => setStarted(value => !value)} />
        </div>
      </section>
      <aside className="criterion-inspector">
        <header><span>WCAG 2.2</span><b>{confidence}%</b></header>
        <small>Selected criterion</small><h1>{selectedIssue.code} {selectedIssue.title}</h1>
        <p>{selectedIssue.description}</p>
        <dl><div><dt>Outcome</dt><dd>{human(active?.outcome || 'pending')}</dd></div><div><dt>Evidence</dt><dd>{evidence} sources</dd></div><div><dt>Open reviews</dt><dd>{pending}</dd></div></dl>
        <button type="button" onClick={() => openOnchainAction('lifecycle', active?.id)}>Manage remediation</button>
        <button type="button" className="criterion-challenge" onClick={() => openOnchainAction('challenge', active?.id)}>Challenge result</button>
        <a href={contractState.explorerUrl} target="_blank" rel="noreferrer">Contract {short(contractState.address)}</a>
      </aside>
      <section className="service-register"><header><h2>Registered services</h2><span>{records.length} records</span></header>{records.map(record => <article key={record.id}><i className="fa-solid fa-window-maximize" /><b>{record.title}</b><span>{record.evidenceCount} checks</span><em>{human(record.status)}</em><button type="button" onClick={() => openOnchainAction('lifecycle', record.id)}>Inspect</button></article>)}</section>
    </main>
  </div>;
}
