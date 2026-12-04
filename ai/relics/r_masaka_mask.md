# Mask of Masaka

- **Type:** Relic
- **ID:** `r_masaka_mask`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_masaka_mask](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_masaka_mask)

## Description

Collection: Religious Artifacts

Category: Psionic Artifacts

Origin: ArchiveD'ArsaySector 1156

Description: This mask serves as a memento of the experience with the D'Arsay archive.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_masaka_mask`
- **Portrait:** `GFX_relic_masaka_mask`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +1 Base Unity

## Active Effect (triggered effect when activated)

- *Examine D'Arsay Archive.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_relics_flavour.1500](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1500.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
