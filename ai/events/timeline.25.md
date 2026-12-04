# timeline.25

- **Type:** Event
- **ID:** `timeline.25`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.25](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.25)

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
- **Not:** Country flag *"first_rare_tech"* is set
- Num Rare Techs: more than 0

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_rare_tech"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline First Rare Tech
  - Override Tooltip: First Rare Tech Milestone \[EVENT_TARGET_0.GetName\] first researched a Rare Tech on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_FIRST_RARE_TECH
  - **Override Texture:**
    - background:GFX_evt_rare_tech_cache
  - **Targets:**
    - event_target:this_country

## Flags set by this event

`first_rare_tech`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
