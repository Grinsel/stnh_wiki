# Machine Worlds

- **Type:** Ascension perk
- **ID:** `ap_machine_worlds`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_machine_worlds](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_machine_worlds)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_machine_worlds`

## Description

We shall shape our worlds into a mirror image of ourselves, replacing the frailty of biology with the immutable perfection of metal.

## Requirements

Conditions to pick this perk (possible):

- Requires more than **1** Ascension Perks

## Potential

Conditions for this perk to be shown at all (potential):

- Is a Machine Empire
- **Not:** Has ascension perk **Machine Worlds**

## Required ascension perks

2+ already activated (number of ascension perks the empire must already have).

## On enabled

Happens when this perk is picked:

- *- Unlocks Terraforming Option: \['concept_pc_machine'\] - Unlocks District Specialization: Replication Hub*
- *- Replaces Rural Districts with specialized Districts - Increases Housing and Jobs from all Districts - Uninhabitable for most Organic Species*
- **If the following is true:**
  - Has civic **Rogue Servitor**
- **Then do:**
  - *\<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\>*
  - *If there are any organics left they will be terminated.*
  - *\<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\>*

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 100`
- **Blocked** if Has valid civic: **Rogue Servitor**

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (1)

- [Rogue Servitor](https://www.stnewhorizons.org/ai/civics/civic_machine_servitor.md) (`civic_machine_servitor`) - in: AI weight, on enabled

---

[Ascension perks index](https://www.stnewhorizons.org/ai/ascension_perks/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
