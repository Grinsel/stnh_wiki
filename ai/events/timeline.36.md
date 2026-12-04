# timeline.36

- **Type:** Event
- **ID:** `timeline.36`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.36](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.36)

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

- **The source:**
  - Remember this as target *"this_country"*
  - **Add Timeline Event:**
    - Type: Timeline Empire
    - Override Id: Timeline Leave Federation
    - Override Tooltip: Left Federation Empire Event \[EVENT_TARGET_0.GetName\] left a Federation on \[GetDate\]
    - **Override Types:**
      - country
    - **Override Text:**
      - text:TIMELINE_LEAVE_FEDERATION
    - **Override Texture:**
      - background:GFX_evt_federation_fleet
    - **Targets:**
      - event_target:this_country

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
