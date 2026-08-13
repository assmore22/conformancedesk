# ConformanceDesk contract specification

Contract: [0x399369ba14486c94183ceAE48429CBF2A3d87dE4](https://explorer-bradbury.genlayer.com/address/0x399369ba14486c94183ceAE48429CBF2A3d87dE4)

## Domain records

- Primary record: `site`
- Child record A: `criterion` through `add_criterion`
- Child record B: `remediation` through `submit_remediation`
- Review method: `verify_conformance_with_genlayer`
- States: `AUDITING`, `REMEDIATING`, `VERIFYING`, `REVIEWED`, `CHALLENGE_WINDOW`, `CERTIFIED`, `ARCHIVED`
- Outcomes: `pending`, `conformant`, `nonconformant`, `manual_review`

Evidence and domain records require the primary record operator. Protocol changes require the contract owner. Validator review ignores instructions embedded in rendered source content. Pending challenges or appeals block finalization, and granted rulings can revise the stored outcome and confidence before settlement.
