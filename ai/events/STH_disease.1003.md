# \[This.GetPlagueName\] outbreak spreading on \[Target.GetName\]

- **Type:** Event
- **ID:** `STH_disease.1003`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1003](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1003)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[This.GetPlagueName\] outbreak spreading on \[Target.GetName\] (text key `STH_disease.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_disease_events.txt`

## Description

Despite efforts to halt the spread of \[This.GetPlagueName\], medical staff are now reporting that the disease has begun to spread amongst the population, putting more lives at risk!

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Situation Disease Lucky Break
- **Target:**
  - **Any Owned Pop Group:**
    - Can Get Diseases: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- +10 Add Situation Progress
- **Situation Widen Plagues:**
  - Location: Target
- **If the following is true:**
  - Has Situation Flag: Situation Disease Spreading 1
- **Then do:**
  - Set Situation Flag: Situation Disease Spreading 2
  - Remove Situation Flag: Situation Disease Spreading 1
- **If the following is true:**
  - Has Situation Flag: Situation Disease Spreading 2
- **Then do:**
  - Set Situation Flag: Situation Disease Spreading 3
  - Remove Situation Flag: Situation Disease Spreading 2
- **If the following is true:**
  - Has Situation Flag: Situation Disease Spreading 3
- **Then do:**
  - Set Situation Flag: Situation Disease Spreading 4
  - Remove Situation Flag: Situation Disease Spreading 3
- **Otherwise, if:**
  - **None of these:**
    - Has Situation Flag: Situation Disease Spreading 1
    - Has Situation Flag: Situation Disease Spreading 2
    - Has Situation Flag: Situation Disease Spreading 3
    - Has Situation Flag: Situation Disease Spreading 4
- **Then do:**
  - Set Situation Flag: Situation Disease Spreading 1
- **Randomly choose one of:**
  - **75:**
    - **Modifier:**
      - `factor = 1.5`
      - Current Situation Approach: Fund additional support for hospitals
    - **Modifier:**
      - `factor = 2`
      - Current Situation Approach: Implement a Lockdown
    - **Modifier:**
      - `factor = 2`
      - Current Situation Approach: Cull diseased pops
    - **Modifier:**
      - `factor = 0.75`
      - Current Stage: Stage 2 Outbreak
    - **Modifier:**
      - `factor = 0.5`
      - Current Stage: Stage 3 Outbreak
    - **Modifier:**
      - `factor = 0.25`
      - Current Stage: Stage 4 Outbreak
  - **25:**
    - **Modifier:**
      - `factor = 0`
      - **None of the following:**
        - **Target:**
          - **Any Owned Pop Group:**
            - Can Get Diseases: **yes**
    - **Situation Widen Plagues:**
      - Location: Target

## Options (1)

1. This is a concern.

## Option 1 of 1: This is a concern.

Button text key: `STH_disease.1003.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
    - **40:**
      - **Set Timed Situation Flag:**
        - Flag: Situation Disease Lucky Break
        - `days = 45`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
