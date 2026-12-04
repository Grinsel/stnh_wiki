# STH_hero_ship.3

- **Type:** Event
- **ID:** `STH_hero_ship.3`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.3](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_ship_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Ship class is **Science Ship**
  - Ship flag *"hero_ship"* is set
  - Ship flag *"nx_01"* is set
  - Ship flag *"refit_planned"* is set
- **Then do:**
  - Remove ship flag *"refit_planned"*
  - Set ship flag *"refit_in_progess"*
  - **The fleet:**
    - Set Event Locked: **yes**
    - Set fleet flag *"refit_in_progess"*
  - **The owner:**
    - End event chain: *"nx01_refit_event_chain"*
    - Trigger event [STH_hero_ship.5](https://www.stnewhorizons.org/ai/events/STH_hero_ship.5.md) after 90 days
- **Otherwise:**
  - **The owner:**
    - End event chain: *"nx01_refit_event_chain"*
  - **If the following is true:**
    - **The owner:**
      - **For any owned ship where:**
        - Ship flag *"nx_01"* is set
        - Ship flag *"refit_planned"* is set
  - **Then do:**
    - Trigger event [STH_hero_ship.68](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md)

## Triggers (2)

Events this event fires:

- [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.5.md) (`STH_hero_ship.5`) - from the event's own effects (not a specific option)
- [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md) <- **this event**
- depth 1: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.5.md) (`STH_hero_ship.5`)
- depth 1: [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`)
- depth 2: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.4.md) (`STH_hero_ship.4`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `nx01_refit_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_nx01Refit1`
- **Source file:** `STH_hero_ship_event_chains.txt`
- **Other events referring to it (4):** [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`), [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.4.md) (`STH_hero_ship.4`), [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`), [`STH_hero_ship.69`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.69.md)

## Flags set by this event

`refit_in_progess`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
