# Explore the Denorios Belt

- **Type:** Event
- **ID:** `STH_bajoran_story.1005`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1005](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** Explore the Denorios Belt (text key `STH_bajoran_story.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_1` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

While the source of the neutrino disturbances was not discovered, the survey of the Denorios Belt has provided scientists on \[Root.Capital.GetName\] with gigaquads of data to pour over.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_bajoran_story.1005.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 18`
  - `min = 120`
  - `max = 350`

## After Effects

Executed after the player has picked an option (whichever it is):

- *Log: "STH_bajoran_story.1005 ended"*

## Triggered By (1)

Events that fire this event:

- [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1018.md) (`STH_bajoran_story.1018`) - via option 1 "Regrettable."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`STH_quadrant_isolation.1`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.1.md)
- depth 11: [`STH_quadrant_isolation.3`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.3.md)
- depth 12: [Explore the Denorios Belt](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1010.md) (`STH_bajoran_story.1010`)
- depth 13: [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1017.md) (`STH_bajoran_story.1017`)
- depth 14: [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1016.md) (`STH_bajoran_story.1016`)
- depth 15: [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1018.md) (`STH_bajoran_story.1018`)
- depth 16: [Explore the Denorios Belt](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1005.md) (`STH_bajoran_story.1005`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
