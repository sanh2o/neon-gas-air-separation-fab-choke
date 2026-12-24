# Neon Gas Semiconductor Chokepoint

**Question:** How much air must you liquefy just to yield one litre of chip-grade neon gas?

> Atmospheric concentration (18.18 ppm) + cryogenic air-separation recovery math vs. concentrated Ukraine/steel-mill byproduct shocks.

Part of the open-calculation Tier 3 series (`#311`, `Supply-chain ghosts & chokepoints`). Parent scaffold: `ChokepointAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/neon-gas-air-separation-fab-choke/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Illustrates stylized elasticity rather than proprietary fab gas-contract hedging.
- New Chinese and Korean air-separation units added significant capacity after 2022.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
