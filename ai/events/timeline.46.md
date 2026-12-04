# timeline.46

- **Type:** Event
- **ID:** `timeline.46`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.46](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.46)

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

- **The source:**
  - Country type is **Fail text**
  - **Not:** Country flag *"first_robot"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **This scope:**
  - Remember this as target *"this_planet"*
- **The source:**
  - Remember this as target *"this_country"*
  - Set country flag *"first_robot"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Robot
    - Override Tooltip: First Robot Milestone \[EVENT_TARGET_0.GetName\] first assembled a Robot on \[EVENT_TARGET_1.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - planet
    - **Override Text:**
      - text:TIMELINE_FIRST_ROBOT
    - **Override Texture:**
      - background:GFX_evt_robot_assembly_plant
    - **Targets:**
      - event_target:this_country
      - event_target:this_planet

## Flags set by this event

`first_robot`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
