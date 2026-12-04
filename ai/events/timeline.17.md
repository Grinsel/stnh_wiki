# timeline.17

- **Type:** Event
- **ID:** `timeline.17`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.17](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.17)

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
- Is Galactic Emperor: **yes**
- **Not:** Country flag *"first_emperor_appointment"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_emperor_appointment"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline First Galactic Appointment
  - Override Tooltip: Declared Emperor Milestone \[EVENT_TARGET_0.GetRulerName\] was first declared \[EVENT_TARGET_0.GetRulerTitle\] on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_FIRST_EMPEROR_APPOINTMENT
  - **Override Texture:**
    - background:GFX_evt_grand_speech
  - **Targets:**
    - event_target:this_country

## Flags set by this event

`first_emperor_appointment`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
