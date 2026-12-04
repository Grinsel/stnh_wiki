# Bajoran Wormhole

- **Type:** Event
- **ID:** `STH_bajoran_story.1011`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1011](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** Bajoran Wormhole (text key `STH_bajoran_story.1011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

A stable wormhole has been discovered in the \[bajoran_system.GetName\] system, apparently terminating deep in the Gamma Quadrant.

Our analysts believe this could change the balance of power in the region.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Add Seen Bypass Type: Wormhole

## Options (2)

1. Intriguing!
2. This is a threat to us all...

## Option 1 of 2: Intriguing!

Button text key: `STH_bajoran_story.1011.a`

### Effects

- Set global flag *"bajoran_wormhole_discovered"*

### Flags set

`bajoran_wormhole_discovered`

## Option 2 of 2: This is a threat to us all...

Button text key: `STH_bajoran_story.1011.b`

### Effects

- Set global flag *"bajoran_wormhole_discovered"*
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Bajor OR Has Carrier Flag: Bajor
      - The owner exists
    - **The owner:**
      - **If the following is true:**
        - Is player-controlled
      - **Then do:**
        - Trigger event [STH_bajoran_story.1022](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1022.md) after 30 days
      - **Otherwise, if:**
        - The overlord exists
        - **The overlord:**
          - Is player-controlled
      - **Then do:**
        - **The overlord:**
          - Trigger event [STH_bajoran_story.1022](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1022.md) after 30 days

### Triggers events

- [Relocate Station to Wormhole](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1022.md) (`STH_bajoran_story.1022`)

### Flags set

`bajoran_wormhole_discovered`

## Triggered By (1)

Events that fire this event:

- [Explore the Denorios Belt](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1010.md) (`STH_bajoran_story.1010`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Relocate Station to Wormhole](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1022.md) (`STH_bajoran_story.1022`) - from option 2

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
- depth 13: [Bajoran Wormhole](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1011.md) (`STH_bajoran_story.1011`) <- **this event**

## Flags set by this event

`bajoran_wormhole_discovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
