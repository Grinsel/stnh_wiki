# Death rate increases!

- **Type:** Event
- **ID:** `STH_disease.1005`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1005](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1005)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** Death rate increases! (text key `STH_disease.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_disease_events.txt`

## Description

Our medical experts have reported that the death toll on \[Target.GetName\] have started to take an alarming rise over the last few days.

With the situation deteriorating rapidly we can only hope the experts are able to resolve the situation

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Current Stage: Stage 1 Outbreak
  - Has Situation Flag: Situation Disease Lucky Escape
- **Target:**
  - Pops on planet: at least 100

## Options (1)

1. Alarming!

## Option 1 of 1: Alarming!

Button text key: `STH_disease.1005.a`

### Effects

- **Randomly choose one of:**
  - **50:**
    - **Target:**
      - **Random Owned Pop Group:**
        - **Where:**
          - **Any one of:**
            - **All of:**
              - **The root scope:**
                - Has Situation Flag: Has Tanerian Plague
              - Has active modifier **Tanerian Plague**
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
                - Has Situation Flag: Has Centauran Flu
              - Has active modifier **Centauran Flu**
            - **All of:**
              - **The root scope:**
                - Has Situation Flag: Has Ynorian Pox
              - Has active modifier **Ynorian Pox**
            - **All of:**
              - **The root scope:**
                - Has Situation Flag: Has Kentaran Pox
              - Has active modifier **Kentaran Pox**
            - **All of:**
              - **The root scope:**
                - Has Situation Flag: Has Rhombic Paguphage
              - Has active modifier **Rhombic Paguphage**
            - **All of:**
              - **The root scope:**
                - Has Situation Flag: Has Monoclinic Paguphage
              - Has active modifier **Monoclinic Paguphage**
            - **All of:**
              - **The root scope:**
                - Has Situation Flag: Has Arxolite Corruption
              - Has active modifier **Arxolite Corruption**
            - **All of:**
              - **The root scope:**
                - Has Situation Flag: Has Manxilite Corruption
              - Has active modifier **Manxilite Corruption**
        - Kill Single Pop: **yes**
  - **50:**
    - **Set Timed Situation Flag:**
      - Flag: Situation Disease Lucky Escape
      - `days = 45`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
