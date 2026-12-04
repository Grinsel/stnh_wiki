# timeline.35

- **Type:** Event
- **ID:** `timeline.35`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.35](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.35)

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
  - Star flag *"unique_system"* is set
- **This scope:**
  - Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Random System Planet:**
    - Remember this as target *"this_system"*
- **This scope:**
  - Remember this as target *"this_country"*
  - **If the following is true:**
    - **Not:** Country flag *"first_unique_system"* is set
  - **Then do:**
    - Set country flag *"first_unique_system"*
    - **Add Timeline Event:**
      - Type: Timeline Milestone
      - Override Id: Timeline First Unique System
      - Override Tooltip: First Unique System Milestone \[EVENT_TARGET_0.GetName\] took control over the unique \[EVENT_TARGET_1.GetName\] system on \[GetDate\]
      - **Override Types:**
        - country
        - planet
      - **Override Text:**
        - text:TIMELINE_TIMELINE_FIRST_UNIQUE_SYSTEM
      - **Override Texture:**
        - background:GFX_evt_ruined_system
      - **Targets:**
        - event_target:this_country
        - event_target:this_system
  - **Otherwise:**
    - **Add Timeline Event:**
      - Type: Timeline Empire
      - Override Id: Timeline Unique System
      - Override Tooltip: Unique System Empire Event \[EVENT_TARGET_0.GetName\] took control over the unique \[EVENT_TARGET_1.GetName\] system on \[GetDate\]
      - **Override Types:**
        - country
        - planet
      - **Override Text:**
        - text:TIMELINE_TIMELINE_UNIQUE_SYSTEM
      - **Override Texture:**
        - background:GFX_evt_ruined_system
      - **Targets:**
        - event_target:this_country
        - event_target:this_system

## Flags set by this event

`first_unique_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
