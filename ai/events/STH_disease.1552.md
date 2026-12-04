# \[This.GetPlagueName\] Ended on \[Target.GetName\]

- **Type:** Event
- **ID:** `STH_disease.1552`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1552](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1552)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[This.GetPlagueName\] Ended on \[Target.GetName\] (text key `STH_disease.1552.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_hospital` ([image](https://www.stnewhorizons.org/pictures/alien_hospital.webp))
- **Source file:** `STH_disease_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Authorities on \[Target.GetName\] are reporting the outbreak of \[This.GetPlagueName\] is now finally under control despite the lack of support provided.

**Condition** (this text is used if):

- Current Situation Approach: Leave to local authorities

## Description variant 2 of 3

Authorities on \[Target.GetName\] are reporting the outbreak of \[This.GetPlagueName\] is now under control with no remaining cases of the disease present amongst the population thanks to the help we provided.

**Condition** (this text is used if):

- Current Situation Approach: Implement a Lockdown OR Current Situation Approach: Send in a Medical Team OR Current Situation Approach: Fund additional support for hospitals

## Description variant 3 of 3

Authorities on \[Target.GetName\] are reporting the outbreak of \[This.GetPlagueName\] is now under control with no remaining cases of the disease present amongst the population, no doubt thanks to the measures we enforced.

**Condition** (this text is used if):

- Current Situation Approach: Cull diseased pops

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Locked: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_disease.1552.a`

### Effects

- ***Behind the scenes:***
  - **Target:**
    - **Every Owned Pop Group:**
      - Remove Plagues: **yes**
- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: PlagueLocation
    - **The planet:**
      - Remove planet flag *"plagueLocation"*
  - **If the following is true:**
    - **Any one of:**
      - Has Special Project: \[diseasePop.GetPlagueName\] outbreak on \[diseasePop.Planet.GetName\]
      - Has Special Project: \[diseasePop.GetPlagueName\] epidemic on \[diseasePop.Planet.GetName\]
      - Has Special Project: Send Task Force to tackle Pandemic
      - Has Special Project: Send Task Force to tackle Pandemic
      - Has Special Project: Laurentian Plague outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Tanerian Plague outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Seripian Flu outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Centauran Flu outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Ynorian Pox outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Kentaran Pox outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Rhombic Paguphage outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Monoclinic Paguphage outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Arxolite Corruption outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Manxilite Corruption outbreak on \[plaguePop.Planet.GetName\]
  - **Then do:**
    - **Abort Special Project:**
      - Type: \[diseasePop.GetPlagueName\] outbreak on \[diseasePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: \[diseasePop.GetPlagueName\] epidemic on \[diseasePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Send Task Force to tackle Pandemic
    - **Abort Special Project:**
      - Type: Send Task Force to tackle Pandemic
    - **Abort Special Project:**
      - Type: Laurentian Plague outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Tanerian Plague outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Seripian Flu outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Centauran Flu outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Ynorian Pox outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Kentaran Pox outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Rhombic Paguphage outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Monoclinic Paguphage outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Arxolite Corruption outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Manxilite Corruption outbreak on \[plaguePop.Planet.GetName\]

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
