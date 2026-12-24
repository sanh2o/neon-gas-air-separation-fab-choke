#!/usr/bin/env python3
"""Generate web/data/study.json for neon-gas-air-separation-fab-choke."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "neon-choke-v1",
  "gases": [
    {
      "id": "ar",
      "label": "Argon (Ar)",
      "ppm": 9340,
      "eff": 0.9,
      "note": "Shielding & plasma etch"
    },
    {
      "id": "ne",
      "label": "Neon (Ne)",
      "ppm": 18.18,
      "eff": 0.65,
      "note": "193 nm DUV excimer laser"
    },
    {
      "id": "he",
      "label": "Helium (He)",
      "ppm": 5.24,
      "eff": 0.0,
      "note": "Too rare in air; mined in wells"
    },
    {
      "id": "kr",
      "label": "Krypton (Kr)",
      "ppm": 1.14,
      "eff": 0.7,
      "note": "248 nm KrF lasers & ion thrusters"
    },
    {
      "id": "xe",
      "label": "Xenon (Xe)",
      "ppm": 0.087,
      "eff": 0.72,
      "note": "3D NAND etch & satellites"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
