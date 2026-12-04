# The Emissary

- **Type:** Event
- **ID:** `STH_bajoran_story.1013`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1013](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1013)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Emissary (text key `STH_bajoran_story.1013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

\[the_emissary.GetName\] wakes up in a green field, with no sign of their ship or crew. Disoriented and confused they shout out, but no one is in sight. Slowly a glowing blue-white orb floats towards the Captain getting closer and closer. Alarmed \[the_emissary.GetName\] reaches for their weapon.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - +100 Add Experience
  - Remember this as target *"the_emissary"*
  - Set leader flag *"the_emissary"*
- **Pick a random owned ship:**
  - **Where:**
    - The leader exists
    - **The leader:**
      - Leader flag *"the_emissary"* is set
    - Ship class is **Military Ship**
  - Remember this as target *"emissary_ship"*
  - Set ship flag *"emissary"*

## Options (2)

1. Shoot the orb.
2. Wait.

## Option 1 of 2: Shoot the orb.

Button text key: `STH_bajoran_story.1013.a`

### Effects

- Trigger event [STH_bajoran_story.1015](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1015.md)
- **The owner:**
  - Set country flag *"emissary_1"*

### Triggers events

- [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1015.md) (`STH_bajoran_story.1015`)

### Flags set

`emissary_1`

## Option 2 of 2: Wait.

Button text key: `STH_bajoran_story.1013.b`

### Effects

- Trigger event [STH_bajoran_story.1015](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1015.md)
- **The owner:**
  - Set country flag *"emissary_2"*

### Triggers events

- [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1015.md) (`STH_bajoran_story.1015`)

### Flags set

`emissary_2`

## Triggers (1)

Events this event fires:

- [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1015.md) (`STH_bajoran_story.1015`) - from option 1, option 2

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
- depth 15: [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1015.md) (`STH_bajoran_story.1015`)
- depth 16: [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1013.md) (`STH_bajoran_story.1013`) <- **this event**

## Flags set by this event

`emissary`, `emissary_1`, `emissary_2`, `the_emissary`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
