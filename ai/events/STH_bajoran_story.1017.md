# The Emissary

- **Type:** Event
- **ID:** `STH_bajoran_story.1017`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1017](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1017)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Emissary (text key `STH_bajoran_story.1017.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

The \[emissary_ship.GetName\] and \[the_emissary.GetName\] emerge from the Wormhole unscathed with the knowledge the Wormhole, otherwise known as the Celestial Temple to the Bajorans is the home of a race of non-corporeal beings existing outside of linear time, simultaneously aware of the past, present, and the future. Their origins remain unknown, but they claim to be 'of Bajor', they have declared \[the_emissary.GetName\] their Emissary and have granted safe passage through their domain.

## Options (1)

1. The Wormhole is open.

## Option 1 of 1: The Wormhole is open.

Button text key: `STH_bajoran_story.1017.a`

### Effects

- **The owner:**
  - Set country flag *"the_emissary"*
  - Trigger event [STH_bajoran_story.1010](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1010.md)
  - Trigger event [STH_bajoran_story.1019](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1019.md) after 5 days
- **The leader:**
  - +400 Add Experience
  - Gain trait: **Emissary of the Prophets**
- **The owner:**
  - Set country flag *"quadrant_invasion_gatekeeper"*

### Triggers events

- [Explore the Denorios Belt](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1010.md) (`STH_bajoran_story.1010`)
- [The Bajoran Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1019.md) (`STH_bajoran_story.1019`)

### Flags set

`quadrant_invasion_gatekeeper`, `the_emissary`

## Triggered By (1)

Events that fire this event:

- [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1016.md) (`STH_bajoran_story.1016`) - via option 1 "We learn through our experiences."

## Triggers (2)

Events this event fires:

- [Explore the Denorios Belt](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1010.md) (`STH_bajoran_story.1010`) - from option 1
- [The Bajoran Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1019.md) (`STH_bajoran_story.1019`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 13: [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1017.md) (`STH_bajoran_story.1017`) <- **this event**

## Flags set by this event

`quadrant_invasion_gatekeeper`, `the_emissary`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
