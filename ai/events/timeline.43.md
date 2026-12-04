# timeline.43

- **Type:** Event
- **ID:** `timeline.43`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.43](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.43)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `timeline` (faction: generic, category: misc, 64 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `timeline_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source's source:**
  - Country type is **Fail text**
  - Country flag *"encountered_first_wormhole"* is set
  - **Not:** Country flag *"first_wormhole"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Random System Planet:**
    - Remember this as target *"this_planet"*
- **The source's source:**
  - Remember this as target *"this_country"*
  - Set country flag *"first_wormhole"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Wormhole
    - Override Tooltip: First Wormhole Milestone \[EVENT_TARGET_0.GetName\] first discovered a wormhole in the \[EVENT_TARGET_1.System.GetName\] system on \[GetDate\]
    - **Override Types:**
      - country
      - planet
    - **Override Text:**
      - text:TIMELINE_FIRST_WORMHOLE
    - **Override Texture:**
      - background:GFX_evt_wormhole
    - **Targets:**
      - event_target:this_country
      - event_target:this_planet

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_first_time`

## Flags set by this event

`first_wormhole`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
