# timeline.45

- **Type:** Event
- **ID:** `timeline.45`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.45](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.45)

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

- **The root scope -> The fleet:**
  - Fleet power: at least 100000
- **The source -> The owner:**
  - Country type is **Fail text**
  - **Not:** Country flag *"first_100k_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The root scope -> The fleet:**
  - Remember this as target *"this_fleet"*
- **The source -> The owner:**
  - Remember this as target *"this_country"*
  - Set country flag *"first_100k_fleet"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First 100k Fleet
    - Override Tooltip: First 100K Fleet Milestone \[EVENT_TARGET_0.GetName\] first assembled a fleet of unprecedented might, the \[EVENT_TARGET_1.GetName\], on \[GetDate\]
    - **Override Types:**
      - country
      - fleet
    - **Override Text:**
      - text:TIMELINE_FIRST_100K_FLEET
    - **Override Texture:**
      - background:GFX_evt_federation_fleet
    - **Targets:**
      - event_target:this_country
      - event_target:this_fleet

## Flags set by this event

`first_100k_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
