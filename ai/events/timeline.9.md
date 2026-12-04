# timeline.9

- **Type:** Event
- **ID:** `timeline.9`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.9](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.9)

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
- Has Precursor Intro: **yes**
- **Not:** Country flag *"first_precursor"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_precursor"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline First Precursor Discovered
  - Override Tooltip: First Precursor Milestone \[EVENT_TARGET_0.GetName\] first discovered a Precursor on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_FIRST_PRECURSOR_DISCOVERED
  - **Override Texture:**
    - background:GFX_evt_alien_ruins
  - **Targets:**
    - event_target:this_country

## Flags set by this event

`first_precursor`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
