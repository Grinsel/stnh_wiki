# STH_MirrorUniverse_event.200

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.200`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.200](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Source file:** `STH_MirrorUniverse_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Pop Group:**
  - **Where:**
    - **Not:** Species class is **Humanoid**
  - **Modify Species:**
    - Species: This
    - **Effect:**
      - **Set Citizenship Type:**
        - Empire: Event Target:Terran Empire
        - Type: Slaves
        - Cooldown: **no**
      - **Set Living Standard:**
        - Empire: Event Target:Terran Empire
        - Type: Basic Subsistence
        - Cooldown: **no**
      - **Set Slavery Type:**
        - Empire: Event Target:Terran Empire
        - Type: Indentured Servitude
        - Cooldown: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
