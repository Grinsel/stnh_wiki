# timeline.42

- **Type:** Event
- **ID:** `timeline.42`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.42](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.42)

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
- **Not:** Country flag *"first_terraform"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **This scope:**
  - Remember this as target *"this_planet"*
- **The source:**
  - Remember this as target *"this_country"*
  - Set country flag *"first_terraform"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Terraform
    - Override Tooltip: First Terraforming Milestone \[EVENT_TARGET_0.GetName\] first terraformed \[EVENT_TARGET_1.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - planet
    - **Override Text:**
      - text:TIMELINE_FIRST_TERRAFORM
    - **Override Texture:**
      - background:GFX_evt_astral_rift_lonely_planet
    - **Targets:**
      - event_target:this_country
      - event_target:this_planet

## Flags set by this event

`first_terraform`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
