# timeline.64

- **Type:** Event
- **ID:** `timeline.64`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.64](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.64)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `timeline` (faction: generic, category: misc, 64 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `timeline_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Crisis
  - Override Id: Timeline Gray Tempest
  - Override Tooltip: Gray Tempest Crisis Event The L-Gates have opened, unleashing the ancient war fleets of the Gray Tempest. Their ships carve a path of destruction across the galaxy, annihilating all in their way. No diplomacy, no mercy, only relentless replication. Planets fall silent, fleets are wiped from existence, and terror spreads. The past has returned and it all looks identical.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_CRISIS_GRAY_TEMPEST
  - **Override Texture:**
    - background:GFX_evt_crisis_declared
  - **Targets:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
