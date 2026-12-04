# timeline.51

- **Type:** Event
- **ID:** `timeline.51`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.51](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.51)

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
- **Not:** Country flag *"first_repeatable_tech"* is set
- Num Repeatable Techs: more than 0

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_repeatable_tech"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline First Repeatable Tech
  - Override Tooltip: First Repeatable Tech Milestone \[EVENT_TARGET_0.GetName\] first researched a Repeatable Tech on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_FIRST_REPEATABLE_TECH
  - **Override Texture:**
    - background:GFX_evt_engineering_research
  - **Targets:**
    - event_target:this_country

## Flags set by this event

`first_repeatable_tech`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
