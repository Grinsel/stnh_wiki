# timeline.50

- **Type:** Event
- **ID:** `timeline.50`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.50](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.50)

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
- **Not:** Country flag *"first_leader_destiny_trait"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"this_leader"*
- Remember this as target *"this_country"*
- Set country flag *"first_leader_destiny_trait"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline First Leader Destiny Trait
  - Override Tooltip: First Destiny Trait Milestone \[EVENT_TARGET_0.GetName\] first obtained a Destiny Trait for \[EVENT_TARGET_1.GetName\] on \[GetDate\]
  - **Override Types:**
    - country
    - leader
  - **Override Text:**
    - text:TIMELINE_FIRST_LEADER_DESTINY_TRAIT
  - **Override Texture:**
    - background:GFX_evt_legendary_leader
  - **Targets:**
    - event_target:this_country
    - event_target:this_leader

## Flags set by this event

`first_leader_destiny_trait`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
