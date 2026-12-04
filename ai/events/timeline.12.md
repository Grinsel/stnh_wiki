# timeline.12

- **Type:** Event
- **ID:** `timeline.12`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.12](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.12)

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

- **The owner:**
  - Country type is **Fail text**
  - **Not:** Country flag *"first_arc_site"* is set
- **The source:**
  - archaeological_site exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"this_planet"*
- **The owner:**
  - Set country flag *"first_arc_site"*
  - Remember this as target *"this_country"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Arc Site
    - Override Tooltip: First Archaeological Site Milestone \[EVENT_TARGET_0.GetName\] first discovered an Archaeological Site in the \[EVENT_TARGET_1.System.GetName\] system on \[GetDate\]
    - **Override Types:**
      - country
      - planet
    - **Override Text:**
      - text:TIMELINE_FIRST_ARC_SITE
    - **Override Texture:**
      - background:GFX_evt_archaeological_dig
    - **Targets:**
      - event_target:this_country
      - event_target:this_planet

## Flags set by this event

`first_arc_site`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
