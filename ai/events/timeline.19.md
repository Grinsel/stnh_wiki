# timeline.19

- **Type:** Event
- **ID:** `timeline.19`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.19](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.19)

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
- **If the following is true:**
  - **Not:** Country flag *"first_deficit"* is set
- **Then do:**
  - Set country flag *"first_deficit"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Deficit
    - Override Tooltip: First Deficit Milestone \[EVENT_TARGET_0.GetName\] first ran a deficit on \[GetDate\]
    - **Override Types:**
      - country
    - **Override Text:**
      - text:TIMELINE_FIRST_DEFICIT
    - **Override Texture:**
      - background:GFX_evt_deficit
    - **Targets:**
      - event_target:this_country
- **Otherwise:**
  - **Add Timeline Event:**
    - Type: Timeline Empire
    - Override Id: Timeline Deficit
    - Override Tooltip: Deficit Empire Event \[EVENT_TARGET_0.GetName\] ran a deficit on \[GetDate\]
    - **Override Types:**
      - country
    - **Override Text:**
      - text:TIMELINE_DEFICIT
    - **Override Texture:**
      - background:GFX_evt_deficit
    - **Targets:**
      - event_target:this_country

## Flags set by this event

`first_deficit`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
