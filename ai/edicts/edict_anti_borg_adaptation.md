# Anti-Borg Frequency Remodulators

- **Type:** Edict
- **ID:** `edict_anti_borg_adaptation`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_anti_borg_adaptation](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_anti_borg_adaptation)

## Properties

- **Duration:** 720 days
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_anti_borg_adaptation`

## Description

Increases the chance that our ships will successfully remodulate their weapons when the Borg attempt to adapt against them.

(Text from localisation key `edict_edict_anti_borg_adaptation_desc`; the interactive page looks up `edict_anti_borg_adaptation_desc` and shows no description for this entry.)

## Resources

Cost and upkeep while active:

- Category: Edicts
- **Cost:**
  - **Trigger:**
    - Has policy: *"anti_borg_1"*
  - +120 Influence
- **Upkeep:**
  - +10 Unity

Raw resource data: category: `"edicts"`; cost: `trigger = [{"has_policy_flag":"anti_borg_1"}]`, `influence = 120`; upkeep: `unity = 10`.

## Potential

Conditions for this edict to be shown at all (potential):

- Has policy: *"anti_borg_1"* OR Has policy: *"anti_borg_2"* OR Has policy: *"anti_borg_3"*
- Is not an Assimilator

## Allow

Conditions to enact it (allow; not shown on the interactive page):

- *(On fail) \[object Object\],\[object Object\]*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip_fail = {
    text = edict_anti_borg_tooltip_fail
    OR = {
        AND = {
            has_policy_flag = anti_borg_1
            NOR = {
                has_edict = edict_anti_borg_assimilation
                has_edict = edict_anti_borg_analysis
            }
        }
        AND = {
            has_policy_flag = anti_borg_2
            NAND = {
                has_edict = edict_anti_borg_assimilation
                has_edict = edict_anti_borg_analysis
            }
        }
        has_policy_flag = anti_borg_3
    }
}
```

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 1
- **More likely (x200)** if Is at war with Target "borgCollective"

## Mentioned in this entry (4)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Edicts (2)

- [Anti-Borg Drone Countermeasures](https://www.stnewhorizons.org/ai/edicts/edict_anti_borg_assimilation.md) (`edict_anti_borg_assimilation`) - in: allow
- [Anti-Borg Tactical Innovations](https://www.stnewhorizons.org/ai/edicts/edict_anti_borg_analysis.md) (`edict_anti_borg_analysis`) - in: allow

### Resources (2)

- [Influence](https://www.stnewhorizons.org/ai/resources/influence.md) (`influence`) - in: resources
- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

## Referenced by (2)

Governance entries (governments, civics, authorities, policies, edicts, councilors, traditions, ascension perks) whose data mention this entry:

### Edicts (2)

- [Anti-Borg Drone Countermeasures](https://www.stnewhorizons.org/ai/edicts/edict_anti_borg_assimilation.md) (`edict_anti_borg_assimilation`) - in: allow
- [Anti-Borg Tactical Innovations](https://www.stnewhorizons.org/ai/edicts/edict_anti_borg_analysis.md) (`edict_anti_borg_analysis`) - in: allow

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
