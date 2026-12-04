# timeline.10

- **Type:** Event
- **ID:** `timeline.10`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.10](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.10)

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
- **Not:** Country flag *"first_espionage_action"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_espionage_action"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline First Espionage Action
  - Override Tooltip: First Espionage Action Milestone \[EVENT_TARGET_0.GetName\] first performed an Espionage action on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_FIRST_ESPIONAGE_ACTION
  - **Override Texture:**
    - background:GFX_evt_spy_network
  - **Targets:**
    - event_target:this_country

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_spynetwork_formed`

## Flags set by this event

`first_espionage_action`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
