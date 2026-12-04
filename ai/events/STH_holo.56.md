# STH_holo.56

- **Type:** Event
- **ID:** `STH_holo.56`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.56](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_holo_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 220
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 82
- Has adopted tradition **The Hologram**
- Has adopted tradition **The Artisan**
- Has adopted tradition **The Workforce Program**
- Has adopted tradition **Activate CMH**
- Has adopted tradition **Please state the nature...**
- **Any Owned Pop Group:**
  - Species class is **Hologram**
- **For any system within borders where:**
  - **Any System Planet:**
    - Is not a colony
- **None of these:**
  - Country flag *"holo_revolution_4"* is set
  - Country flag *"holo_revolution_cooldown"* is set
  - Country flag *"holo_revolution_never"* is set
  - Country flag *"ap_holographical_freedom"* is set
  - Has ascension perk **Photons be Free**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `factor = 2`
      - Country flag *"holo_revolution_4_peace"* is set
    - **Modifier:**
      - `factor = 0.1`
      - Country flag *"holo_revolution_4_force"* is set
    - **Modifier:**
      - `factor = 1.1`
      - Country flag *"holo_revolution_1_spare"* is set OR Country flag *"holo_revolution_2_spare"* is set OR Country flag *"holo_revolution_3_spare"* is set
    - **Randomly choose one of:**
      - **70:**
      - **30:**
        - Set country flag *"holo_revolution_never"*
  - **10:**
    - **Modifier:**
      - `factor = 2`
      - Country flag *"holo_revolution_4_peace"* is set
    - **Modifier:**
      - `factor = 0.1`
      - Country flag *"holo_revolution_4_force"* is set
    - **Modifier:**
      - `factor = 2`
      - Country flag *"holo_revolution_1_spare"* is set OR Country flag *"holo_revolution_2_spare"* is set OR Country flag *"holo_revolution_3_spare"* is set
    - Trigger event [STH_holo.57](https://www.stnewhorizons.org/ai/events/STH_holo.57.md) after 90 days (random delay up to 20 days)
  - **10:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"holo_revolution_4_peace"* is set
    - **Modifier:**
      - `factor = 5`
      - Country flag *"holo_revolution_4_force"* is set
    - **Modifier:**
      - `factor = 2`
      - Country flag *"holo_revolution_1_terminated"* is set OR Country flag *"holo_revolution_2_terminated"* is set OR Country flag *"holo_revolution_3_terminated"* is set
    - Trigger event [STH_holo.58](https://www.stnewhorizons.org/ai/events/STH_holo.58.md) after 90 days (random delay up to 20 days)

## Triggers (2)

Events this event fires:

- [Photons be Free](https://www.stnewhorizons.org/ai/events/STH_holo.57.md) (`STH_holo.57`) - from the event's own effects (not a specific option)
- [Photonic Freedom](https://www.stnewhorizons.org/ai/events/STH_holo.58.md) (`STH_holo.58`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_holo.56`](https://www.stnewhorizons.org/ai/events/STH_holo.56.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_holo.56`](https://www.stnewhorizons.org/ai/events/STH_holo.56.md) <- **this event**
- depth 1: [Photons be Free](https://www.stnewhorizons.org/ai/events/STH_holo.57.md) (`STH_holo.57`)
- depth 1: [Photonic Freedom](https://www.stnewhorizons.org/ai/events/STH_holo.58.md) (`STH_holo.58`)

## Flags set by this event

`holo_revolution_never`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
