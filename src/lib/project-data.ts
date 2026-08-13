import deployment from '../../deployment.json';

export const project = {
  id: "62-conformancedesk",
  name: "ConformanceDesk",
  product: "Web accessibility remediation and certification",
  audience: "accessibility specialists, product teams, and public service owners",
  pain: "connect public page evidence, criteria, issues, remediations, and verification into one appealable conformance certificate",
  kicker: "Conformance desk",
  headline: "Turn accessibility findings into verified remediation.",
  intro: "Organize criteria, page evidence, issues, fixes, retests, and appeals around a public conformance certificate.",
  metric: "criteria verified",
  action: "Register service",
  icon: "fa-universal-access",
  primaryKind: "site",
  primaryTitle: "Site or service",
  extraLabel: "Conformance standard",
  createMethod: "register_site",
  childA: "criterion",
  childB: "remediation",
  routes: ["services","criteria","issues","remediation","certificate"],
  statuses: ["AUDITING","REMEDIATING","VERIFYING","REVIEWED","CHALLENGE_WINDOW","CERTIFIED","ARCHIVED"],
  outcomes: ["pending","conformant","nonconformant","manual_review"],
  sourceUrl: "https://www.w3.org/WAI/standards-guidelines/wcag/",
  sourceLabel: "W3C Web Content Accessibility Guidelines",
  layout: "accessibility-workbench",
  palette: ["#ffffff","#111111","#005fcc","#b5f24b"],
} as const;

export const contractState = {
  network: 'GenLayer Bradbury',
  chainId: deployment.chainId,
  status: 'deployed',
  address: deployment.contractAddress,
  deployTxHash: deployment.deployTxHash,
  explorerUrl: deployment.contractExplorer,
};
