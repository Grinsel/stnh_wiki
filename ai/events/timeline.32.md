# timeline.32

- **Type:** Event
- **ID:** `timeline.32`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.32](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.32)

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

- *Never*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"lost_galatron"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline Lost Galatron
  - Override Tooltip: Lost Galatron Milestone \[EVENT_TARGET_0.GetName\] lost the Galatron on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_LOST_GALATRON
  - **Override Texture:**
    - background:GFX_relic_galatron
  - **Targets:**
    - event_target:this_country

## Flags set by this event

`lost_galatron`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
