# ConformanceDesk

Turn accessibility findings into verified remediation.

ConformanceDesk is a GenLayer Bradbury application for web accessibility remediation and certification. It gives accessibility specialists, product teams, and public service owners a concrete workflow to connect public page evidence, criteria, issues, remediations, and verification into one appealable conformance certificate. The client reads its register from the deployed intelligent contract; it does not ship sample records or substitute static outcomes when a contract read fails.

## Live architecture

| Layer | Implementation |
| --- | --- |
| Live app | [conformance-desk.vercel.app](https://conformance-desk.vercel.app) |
| Network | GenLayer Bradbury, chain `4221` |
| Contract | [`0x399369ba14486c94183ceAE48429CBF2A3d87dE4`](https://explorer-bradbury.genlayer.com/address/0x399369ba14486c94183ceAE48429CBF2A3d87dE4) |
| Reasoning | validator-local `gl.nondet.web.get` with render fallback, `gl.nondet.exec_prompt`, custom consensus |
| Settlement | operator permissions, challenges, appeals, blocked finalization, audit log, reputation |
| Wallet UX | RainbowKit + wagmi on Bradbury |
| Interface | accessibility workbench, semantic DOM preview, Font Awesome prepared icon assets |

## Product workflow

1. Create a site with a public primary source.
2. Attach criterion and remediation records.
3. Lock the evidence set and invoke GenLayer web reasoning.
4. Open the review window, then resolve challenges and appeals.
5. Finalize only when no filing remains pending.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Connect an EVM browser wallet through RainbowKit and switch to GenLayer Bradbury when prompted.

## Verification

```bash
npm run typecheck
npm run build
npm test
npm run test:network
```

See [CONTRACT_SPEC.md](./CONTRACT_SPEC.md), [DESIGN.md](./DESIGN.md), [SECURITY.md](./SECURITY.md), and [public/assets/ASSET_SOURCES.md](./public/assets/ASSET_SOURCES.md).
