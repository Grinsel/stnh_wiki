# timeline.39

- **Type:** Event
- **ID:** `timeline.39`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.39](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.39)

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
- Is Galactic Emperor: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"this_leader"*
- **Add Timeline Event:**
  - Type: Timeline Empire
  - Override Id: Timeline Emperor Dies
  - Override Tooltip: Emperor Died Empire Event \[EVENT_TARGET_0.GetName\] passed away at the age of \[EVENT_TARGET_0.GetAge\] on \[GetDate\]
  - **Override Types:**
    - leader
  - **Override Text:**
    - text:TIMELINE_EMPEROR_DIES
  - **Override Texture:**
    - background:GFX_evt_space_funeral
  - **Targets:**
    - event_target:this_leader

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
