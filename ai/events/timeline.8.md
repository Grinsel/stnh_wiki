# timeline.8

- **Type:** Event
- **ID:** `timeline.8`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.8](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.8)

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
- **The source -> The owner:**
  - Is the same as The root scope

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"this_country"*
- **The source:**
  - Remember this as target *"this_megastructure"*
- **If the following is true:**
  - **Not:** Country flag *"first_megastructure"* is set
- **Then do:**
  - Set country flag *"first_megastructure"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Megastructure
    - Override Tooltip: First Megastructure Milestone \[EVENT_TARGET_0.GetName\] first built a \[EVENT_TARGET_1.GetName\] in the \[EVENT_TARGET_1.System.GetName\] system on \[GetDate\]
    - **Override Types:**
      - country
      - megastructure
    - **Override Text:**
      - text:TIMELINE_FIRST_MEGASTRUCTURE
    - **Override Texture:**
      - background:GFX_evt_megastructure_construction
    - **Targets:**
      - event_target:this_country
      - event_target:this_megastructure
- **Otherwise:**
  - **Add Timeline Event:**
    - Type: Timeline Empire
    - Override Id: Timeline Megastructure
    - Override Tooltip: Megastructure Built Empire Event \[EVENT_TARGET_0.GetName\] built a \[EVENT_TARGET_1.GetName\] in the \[EVENT_TARGET_1.System.GetName\] system on \[GetDate\]
    - **Override Types:**
      - country
      - megastructure
    - **Override Text:**
      - text:TIMELINE_EVENT_MEGASTRUCTURE
    - **Override Texture:**
      - background:GFX_evt_megastructure_construction
    - **Targets:**
      - event_target:this_country
      - event_target:this_megastructure

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_megastructure_built`

## Flags set by this event

`first_megastructure`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
