# timeline.54

- **Type:** Event
- **ID:** `timeline.54`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.54](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.54)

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

- **Add Timeline Event:**
  - Type: Timeline Empire
  - Override Id: Timeline Destroyed Leviathan
  - Override Tooltip: Leviathan Destroyed Empire Event \[EVENT_TARGET_0.GetName\] destroyed the \[EVENT_TARGET_1.GetName\] on \[GetDate\]
  - **Override Types:**
    - country
    - country
  - **Override Text:**
    - text:TIMELINE_DESTROYED_LEVIATHAN
  - **Override Texture:**
    - background:GFX_evt_astral_rift_ancient_battlegrounds_leviathan
  - **Targets:**
    - event_target:leviathan_destroyer_country
    - event_target:leviathan_destroyed_country

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
