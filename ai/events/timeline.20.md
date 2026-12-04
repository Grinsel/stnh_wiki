# timeline.20

- **Type:** Event
- **ID:** `timeline.20`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.20](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.20)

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
- **Not:** Country flag *"first_species_modification"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_species_modification"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline First Species Modification
  - Override Tooltip: First Species Modification Milestone \[EVENT_TARGET_0.GetName\] first modified a species on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_FIRST_SPECIES_MODIFICATION
  - **Override Texture:**
    - background:GFX_evt_genetic_modification
  - **Targets:**
    - event_target:this_country

## Flags set by this event

`first_species_modification`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
