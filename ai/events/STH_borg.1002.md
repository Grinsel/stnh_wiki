# STH_borg.1002

- **Type:** Event
- **ID:** `STH_borg.1002`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1002](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **no**
- Country flag *"borg_encountered"* is set
- **Any Controlled Planet:**
  - Planet class is **Unicomplex Section**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Controlled Planet:**
  - **Where:**
    - Planet class is **Unicomplex Section**
  - **Carrier Event:**
    - Id: STH Borg.1003
    - `days = 2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
