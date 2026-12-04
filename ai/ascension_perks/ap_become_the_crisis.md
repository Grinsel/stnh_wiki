# The Weak will Perish

- **Type:** Ascension perk
- **ID:** `ap_become_the_crisis`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_become_the_crisis](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_become_the_crisis)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_become_the_crisis`

## Description

From the depths of fluidic space, we emerge to cleanse the galaxy. The weak will perish in the face of our unyielding tide, for we are the Undine, harbingers of chaos and annihilation.

## Requirements

Conditions to pick this perk (possible):

- **Any one of:**
  - Is AI-controlled AND Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 190
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 70

## Potential

Conditions for this perk to be shown at all (potential):

- Requires Nemesis DLC
- **Not:** Has ascension perk **The Weak will Perish**
- **Any one of:**
  - Is AI-controlled AND Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set

## On enabled

Happens when this perk is picked:

- ***Behind the scenes:***
  - Set Ai Personality: Became The Crisis
- Activate Crisis Progression: Nemesis Path

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 100`
- **More likely (x10000)** if Is AI-controlled AND Country flag *"undine_vanguard"* is set
- **Blocked** if
  - Years passed: fewer than 220
  - Is Tng Era: **no**
  - Country flag *"the_borg_collective"* is set
- **Blocked** if
  - Years passed: fewer than 60
  - Is Tng Era: **yes**
  - Country flag *"the_borg_collective"* is set
- **More likely (x10000)** if Country flag *"undine_vanguard"* is set AND Country flag *"became_the_crisis"* is set

## Referenced by (3)

Governance entries (governments, civics, authorities, policies, edicts, councilors, traditions, ascension perks) whose data mention this entry:

### Policies (3)

- [Diplomatic Stance](https://www.stnewhorizons.org/ai/policies/diplomatic_stance.md) (`diplomatic_stance`) - in: policy options
- [Orbital Bombardment](https://www.stnewhorizons.org/ai/policies/orbital_bombardment.md) (`orbital_bombardment`) - in: policy options
- [Total War Behavior](https://www.stnewhorizons.org/ai/policies/nomad_total_war.md) (`nomad_total_war`) - in: policy options

---

[Ascension perks index](https://www.stnewhorizons.org/ai/ascension_perks/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
