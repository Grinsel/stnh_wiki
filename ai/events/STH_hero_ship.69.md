# STH_hero_ship.69

- **Type:** Event
- **ID:** `STH_hero_ship.69`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.69](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.69)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_ship_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire OR Is Evil Earth Empire:
- **Not:** Country flag *"nx_refit_completion_in_progress"* is set
- **The source's source:**
  - Ship flag *"nx_01"* is set OR Ship flag *"refit_in_progess"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"nx_refit_yes"*
- End event chain: *"nx01_refit_event_chain"*
- **Abort Special Project:**
  - Type: Enterprise Refit
- *Log: "NX DEBUG: NX-01 destroyed; cancelled NX refit chain"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `nx01_refit_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_nx01Refit1`
- **Source file:** `STH_hero_ship_event_chains.txt`
- **Other events referring to it (4):** [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`), [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md), [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.4.md) (`STH_hero_ship.4`), [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
