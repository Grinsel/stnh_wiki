# Total War Behavior

- **Type:** Policy
- **ID:** `nomad_total_war`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=nomad_total_war](https://www.stnewhorizons.org/governments.html?tab=policies&select=nomad_total_war)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_nomad_total_war`

## Description

We do not govern planets, but sometimes perhaps a subject can be left in place.

(Text from localisation key `policy_nomad_total_war_desc`; the interactive page looks up `nomad_total_war_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is Nomadic: **yes**

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Subjugate

- **Option ID:** `nomad_total_war_subject`
- **Policy flags:** `nomad_total_war_subject`

Description (not shown on the interactive page):

Newly conquered land should be ruled by a subject loyal to us. Automatically generate Subjects when occupying planets in Total Wars

No modifiers listed.

#### AI weight of Subjugate

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **+5 priority**
- **+5 priority**
- **Blocked** if Has Valid Ai Personality: AND Has Ai Personality Behaviour: Purger

### Option 2: Displace

- **Option ID:** `nomad_total_war_displace`
- **Policy flags:** `nomad_total_war_displace`

Description (not shown on the interactive page):

Alien life deserves to keep existing, but the planets near us really should be vacated. Automatically generate Temporary Subjects who will Displace Pops, once finished they will disband

No modifiers listed.

#### AI weight of Displace

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 5`
- **Blocked** if Has Valid Ai Personality: AND Has Ai Personality Behaviour: Multispecies

### Option 3: Purge

- **Option ID:** `nomad_total_war_purge`
- **Policy flags:** `nomad_total_war_purge`

Description (not shown on the interactive page):

Planetbound life is so flawed, let us exterminate it from the galaxy. Automatically generate Temporary Subjects who will Purge Pops, once finished they will disband and transfer over accumulated resources

No modifiers listed.

#### AI weight of Purge

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **More likely (x40)** if Has **Gestalt Consciousness** ethic AND Values Others:
- **Blocked** if
  - Is Pacifist OR Values Others:
- **Blocked** if
  - Has Valid Ai Personality: **yes**
  - **None of these:**
    - Has Ai Personality Behaviour: Purger
    - Has **Gestalt Consciousness** ethic
    - Has origin **Necrophage** AND Is Xenophobe
- **More likely (x10)** if Has ascension perk **The Weak will Perish**
- **More likely (x1000)** if Has origin **Necrophage** AND Is Xenophobe

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Ascension perks (1)

- [The Weak will Perish](https://www.stnewhorizons.org/ai/ascension_perks/ap_become_the_crisis.md) (`ap_become_the_crisis`) - in: policy options

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
