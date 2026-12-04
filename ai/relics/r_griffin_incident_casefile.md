# Griffin Incident Casefile

- **Type:** Relic
- **ID:** `r_griffin_incident_casefile`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_griffin_incident_casefile](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_griffin_incident_casefile)

## Description

A sealed archive recovered from a derelict vessel whose final logs describe a phenomenon that corrupted perception, memory and sensor truth before the crew vanished. The casefile is dangerous, incomplete and invaluable.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_out_of_time`
- **Portrait:** `GFX_relic_out_of_time`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity
- **Produces:**
  - +3 Physics Research
  - +3 Society Research

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +10% Anomaly Research Speed
  - +5% Anomaly Chance

## Active Effect (triggered effect when activated)

- *Reopen the sealed casefile, gaining Physics Research, Society Research and Minor Artifacts.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Gain Physics Research +500, Society Research +500, Minor Artifacts +5
  - Trigger event [STH_griffin_incident.20](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.20.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
