# Major Fleet victory

- **Type:** Event
- **ID:** `STH_control.153`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.153](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.153)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_control.153.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battleAI` ([image](https://www.stnewhorizons.org/pictures/battleAI.webp))
- **Source file:** `STH_control_ai_events.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"control_ai_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"aicrisis_resolved_forcefully"*
- Trigger event [STH_control.154](https://www.stnewhorizons.org/ai/events/STH_control.154.md) after 3 days
- **The source:**
  - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Victory over Control](https://www.stnewhorizons.org/ai/events/STH_control.154.md) (`STH_control.154`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Major Fleet victory](https://www.stnewhorizons.org/ai/events/STH_control.153.md) (`STH_control.153`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Major Fleet victory](https://www.stnewhorizons.org/ai/events/STH_control.153.md) (`STH_control.153`) <- **this event**
- depth 1: [Victory over Control](https://www.stnewhorizons.org/ai/events/STH_control.154.md) (`STH_control.154`)

## Flags set by this event

`aicrisis_resolved_forcefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
