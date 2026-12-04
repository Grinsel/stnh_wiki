# The Emissary

- **Type:** Event
- **ID:** `STH_bajoran_story.1018`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1018](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1018)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Emissary (text key `STH_bajoran_story.1018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

There has been no sign of \[emissary_ship.GetName\] and \[the_emissary.GetName\] since they went to investigate the readings in the Denorios Belt, we can only assumed their ship was destroyed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"no_emissary"*

## Options (1)

1. Regrettable.

## Option 1 of 1: Regrettable.

Button text key: `STH_bajoran_story.1018.a`

### Effects

- **The owner:**
  - Set country flag *"no_emissary"*
  - Trigger event [STH_bajoran_story.1005](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1005.md) after 1 days
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"emissary_ship"* is set
  - Destroy Ship: THIS

### Triggers events

- [Explore the Denorios Belt](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1005.md) (`STH_bajoran_story.1005`)

### Flags set

`no_emissary`

## Triggered By (1)

Events that fire this event:

- [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1016.md) (`STH_bajoran_story.1016`) - via option 2 "Time to destroy you."

## Triggers (1)

Events this event fires:

- [Explore the Denorios Belt](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1005.md) (`STH_bajoran_story.1005`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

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
- depth 15: [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1018.md) (`STH_bajoran_story.1018`) <- **this event**

## Flags set by this event

`no_emissary`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
