# timeline.13

- **Type:** Event
- **ID:** `timeline.13`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.13](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.13)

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
- Requires more than **0** Ascension Perks
- **Not:** Country flag *"first_ascension_perk"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_ascension_perk"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline First Ascension Perk
  - Override Tooltip: First Ascension Perk Milestone \[EVENT_TARGET_0.GetName\] first selected an Ascension Perk on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_FIRST_ASCENSION_PERK
  - **Override Texture:**
    - background:GFX_evt_throne_room
  - **Targets:**
    - event_target:this_country

## Flags set by this event

`first_ascension_perk`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
