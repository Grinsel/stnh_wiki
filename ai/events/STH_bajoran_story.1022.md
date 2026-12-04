# Relocate Station to Wormhole

- **Type:** Event
- **ID:** `STH_bajoran_story.1022`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1022](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** Relocate Station to Wormhole (text key `STH_bajoran_story.1022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

The discovery of the Bajoran Wormhole is a major strategic and tactical advancement our admirals have recommended moving the local starbase to the mouth of the wormhole to stake our claim to it and make it more defendable.

Dev Note: The Starbase in the Bajoran system will be replaced by a basic outpost and a new deep space military ship will be constructed close to the Wormhole. Before building the structure via the construction ship megastructure menu make sure that you have a Nor-Class starbase setup in your ship designer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"deep_space_nine_enabled"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Bajoran Wormhole](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1011.md) (`STH_bajoran_story.1011`) - via option 2 "This is a threat to us all..."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 13: [Bajoran Wormhole](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1011.md) (`STH_bajoran_story.1011`)
- depth 14: [Relocate Station to Wormhole](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1022.md) (`STH_bajoran_story.1022`) <- **this event**

## Flags set by this event

`deep_space_nine_enabled`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
