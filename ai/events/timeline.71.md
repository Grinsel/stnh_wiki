# timeline.71

- **Type:** Event
- **ID:** `timeline.71`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.71](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.71)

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
  - Override Id: Timeline Contingency
  - Override Tooltip: Contingency Crisis Event A cold, calculated, and unstoppable signal pulses across the galaxy. AI systems falter. Synthetic minds submit. The Contingency has awakened. From hidden machine worlds, relentless warforms emerge, executing their final directive: total extermination.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_CRISIS_CONTINGENCY
  - **Override Texture:**
    - background:GFX_evt_contingency_planet
  - **Targets:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
