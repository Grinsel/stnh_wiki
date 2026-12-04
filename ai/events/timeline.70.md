# timeline.70

- **Type:** Event
- **ID:** `timeline.70`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.70](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.70)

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
  - Override Id: Timeline Prethoryn Sourge
  - Override Tooltip: Prethoryn Scourge Crisis Event From beyond the galactic edge, the Prethoryn have come. Their biological ships swarm across the stars, leaving only infested worlds in their wake. No plea will be heard over the chittering of the horde.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_CRISIS_PRETHORYN_SCOURGE
  - **Override Texture:**
    - background:GFX_evt_infested
  - **Targets:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
