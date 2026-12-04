# timeline.47

- **Type:** Event
- **ID:** `timeline.47`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.47](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.47)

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
- **Not:** Country flag *"council_expanded_to_max"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"this_country"*
- Set country flag *"council_expanded_to_max"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline Council Max Expansion
  - Override Tooltip: Council Expanded Milestone \[EVENT_TARGET_0.GetName\] expanded the Council to its maximum capacity on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_COUNCIL_MAX_EXPAND
  - **Override Texture:**
    - background:GFX_evt_grand_speech
  - **Targets:**
    - event_target:this_country

## Flags set by this event

`council_expanded_to_max`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
