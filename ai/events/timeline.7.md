# timeline.7

- **Type:** Event
- **ID:** `timeline.7`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.7](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.7)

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
- **The source:**
  - Remember this as target *"this_planet"*
- **If the following is true:**
  - **Not:** Country flag *"first_rebellion"* is set
- **Then do:**
  - Set country flag *"first_rebellion"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Rebellion
    - Override Tooltip: First Rebellion Milestone \[EVENT_TARGET_0.GetName\] first faced rebellion on colony \[EVENT_TARGET_1.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - planet
    - **Override Text:**
      - text:TIMELINE_FIRST_REBELLION
    - **Override Texture:**
      - background:GFX_evt_alien_propaganda
    - **Targets:**
      - event_target:this_country
      - event_target:this_planet
- **Otherwise:**
  - **Add Timeline Event:**
    - Type: Timeline Empire
    - Override Id: Timeline Rebellion
    - Override Tooltip: Rebellion Empire Event \[EVENT_TARGET_0.GetName\] faced rebellion on colony \[EVENT_TARGET_1.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - planet
    - **Override Text:**
      - text:TIMELINE_REBELLION
    - **Override Texture:**
      - background:GFX_evt_open_revolt
    - **Targets:**
      - event_target:this_country
      - event_target:this_planet

## Flags set by this event

`first_rebellion`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
