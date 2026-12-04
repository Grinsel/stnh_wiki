# timeline.24

- **Type:** Event
- **ID:** `timeline.24`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.24](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `timeline` (faction: generic, category: misc, 64 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `timeline_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Country flag *"covenant_end_of_the_cycle"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline End Of The Cycle
  - Override Tooltip: End of the Cycle Milestone \[EVENT_TARGET_0.GetName\] made a Covenant with the End of the Cycle on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_END_OF_THE_CYCLE
  - **Override Texture:**
    - background:GFX_evt_crisis_declared
  - **Targets:**
    - event_target:this_country

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
