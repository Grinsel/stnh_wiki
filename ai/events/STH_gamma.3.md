# STH_gamma.3

- **Type:** Event
- **ID:** `STH_gamma.3`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.3](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_expedition_gamma_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"bajoran_homeworld"* is set
  - **The star:**
    - Remember this globally as target *"bajoran_sun"*
- **Target "bajoran system":**
  - **Create Ambient Object:**
    - Type: Denorios Belt Anomaly
    - Location: This
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:bajoran_sun
      - -150 Distance
      - +195 Angle
    - Set Ambient Object Flag: Wormhole Event Location

## Triggered By (1)

Events that fire this event:

- [`STH_gamma.1`](https://www.stnewhorizons.org/ai/events/STH_gamma.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_gamma.1`](https://www.stnewhorizons.org/ai/events/STH_gamma.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gamma.1`](https://www.stnewhorizons.org/ai/events/STH_gamma.1.md)
- depth 1: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.2.md) (`STH_gamma.2`)
- depth 1: [`STH_gamma.3`](https://www.stnewhorizons.org/ai/events/STH_gamma.3.md) <- **this event**

## Flags set by this event

`wormhole_event_location`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
