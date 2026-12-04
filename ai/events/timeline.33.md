# timeline.33

- **Type:** Event
- **ID:** `timeline.33`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.33](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.33)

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
- **Not:** Country flag *"reached_end"* is set
- **Check Galaxy Setup Value:**
  - Setting: Victory Year
  - Value: at most years_passed

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"reached_end"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline Reached End
  - Override Tooltip: Legacy Fulfilled Milestone \[EVENT_TARGET_0.GetName\] Played until the Victory Year
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_REACHED_END
  - **Override Texture:**
    - background:GFX_evt_victorious_army
  - **Targets:**
    - event_target:this_country

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`reached_end`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
