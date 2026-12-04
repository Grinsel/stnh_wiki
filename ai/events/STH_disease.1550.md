# \[This.GetPlagueName\] Ended on \[Target.GetName\]

- **Type:** Event
- **ID:** `STH_disease.1550`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1550](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1550)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[This.GetPlagueName\] Ended on \[Target.GetName\] (text key `STH_disease.1550.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_hospital` ([image](https://www.stnewhorizons.org/pictures/alien_hospital.webp))
- **Source file:** `STH_disease_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Without additional support from \[Root.GetName\] the situation on \[Target.GetName\] has ended in disastor, leaving the planet badly effected by the recent outbreak.

**Condition** (this text is used if):

- Current Situation Approach: Leave to local authorities

## Description variant 2 of 3

Despite our best efforts to help the people of \[Target.GetName\] the outbreak has still ended in disastor with many still suffering the impact of the outbreak.

**Condition** (this text is used if):

- Current Situation Approach: Send in a Medical Team OR Current Situation Approach: Fund additional support for hospitals OR Current Situation Approach: Implement a Lockdown

## Description variant 3 of 3

Despite our draconian measures to halt the impact of the disease outbreak on \[Target.GetName\] the situation has still ended in disastor with still suffering the effects of the outbreak.

**Condition** (this text is used if):

- Current Situation Approach: Cull diseased pops

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target:**
  - Apply modifier **"Site of Recent Plague"** for 900 days
- Set Situation Locked: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_disease.1550.a`

### Effects

- **Target:**
  - **Every Owned Pop Group:**
    - **Where:**
      - **Any one of:**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Laurentian Plague
          - Has active modifier **Laurentian Plague**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Seripian Flu
          - Has active modifier **Seripian Flu**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Tanerian Plague
          - Has active modifier **Tanerian Plague**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Centauran Flu
          - Has active modifier **Centauran Flu**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Kentaran Pox
          - Has active modifier **Kentaran Pox**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Ynorian Pox
          - Has active modifier **Ynorian Pox**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Rhombic Paguphage
          - Has active modifier **Rhombic Paguphage**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Arxolite Corruption
          - Has active modifier **Arxolite Corruption**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Manxilite Corruption
          - Has active modifier **Manxilite Corruption**
        - **All of:**
          - **The root scope:**
            - Has Situation Flag: Has Monoclinic Paguphage
          - Has active modifier **Monoclinic Paguphage**
    - Remove modifier **"Laurentian Plague"**
    - Remove modifier **"Tanerian Plague"**
    - Remove modifier **"Seripian Flu"**
    - Remove modifier **"Centauran Flu"**
    - Remove modifier **"Kentaran Pox"**
    - Remove modifier **"Ynorian Pox"**
    - Remove modifier **"Rhombic Paguphage"**
    - Remove modifier **"Arxolite Corruption"**
    - Remove modifier **"Manxilite Corruption"**
    - Remove modifier **"Monoclinic Paguphage"**
    - **Randomly choose one of:**
      - **30:**
        - **Modifier:**
          - `factor = 0`
          - **The planet:**
            - Pops on planet: at most 100
        - Kill Single Pop: **yes**
      - **70:**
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
