# nomads.37

- **Type:** Event
- **ID:** `nomads.37`
- **Listed in:** [Events > nomads](https://www.stnewhorizons.org/ai/events/groups/nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.37](https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nomads` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_events_1.txt`

## Trigger Conditions

The event can only fire if:

- Is Nomadic: **yes**
- Is Star Seeker Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End Nomad Festival Effect: **yes**
- **Every Owned Ship:**
  - **Where:**
    - Is System Locked: **yes**
  - Set System Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
