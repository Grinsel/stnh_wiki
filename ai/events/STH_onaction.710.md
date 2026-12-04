# STH_onaction.710

- **Type:** Event
- **ID:** `STH_onaction.710`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.710](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.710)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Country flag *"united_federation_of_planets"* is set
- **FROMFROM:**
  - Star flag *"bajoran_homeworld"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "\[this.GetName\] through the wormhole"*
- **Every Owned Ship:**
  - **Set Timed Ship Flag:**
    - Flag: Recent Travel To Gamma Quad
    - `days = 600`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_wormhole`

## Flags set by this event

`recent_travel_to_gamma_quad`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
