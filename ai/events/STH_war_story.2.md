# Threats to Romulus

- **Type:** Event
- **ID:** `STH_war_story.2`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Threats to Romulus (text key `STH_war_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Greetings senators I am \[valdore_romulan_leader.GetName\] chief military adviser to the Praetor, I must make you aware of trouble building on our borders. The burgeoning alliance between the Humans, Andorians, Tellarites, and our despised cousins on Vulcan has moved from being mere hearsay to an actual possibility. Any alliance they form will turn them into a potential superpower and putting our borders at risk.

It is time you allowed me to unleashed the holo-projection technology that my team has been working on and turn these races against each other.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"valdoreTrIrrhaimehn"* is set
  - Set leader flag *"valdore_romulan_leader"*
  - Remember this globally as target *"valdore_romulan_leader"*

## Options (3)

1. Explain yourself Admiral.
2. This is not a plan fit for the Empire.
3. You may proceed.

## Option 1 of 3: Explain yourself Admiral.

Button text key: `STH_war_story.2.c`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Our drones can project the hull configuration of any vessel over its outer hull, by using these drones we can stir up trouble between these allied worlds.

## Option 2 of 3: This is not a plan fit for the Empire.

Button text key: `STH_war_story.2.a`

### Effects

- Set country flag *"romulan_earth_war_united_no"*

### Flags set

`romulan_earth_war_united_no`

## Option 3 of 3: You may proceed.

Button text key: `STH_war_story.2.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"federation_founder"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Is player-controlled
  - Trigger event [STH_war_story.3](https://www.stnewhorizons.org/ai/events/STH_war_story.3.md) after 10 days (random delay up to 3 days)
- Set global flag *"romulan_war_started"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x1000)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Distress call from \[event_target:rom_earth_war_unity_ship_1.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.3.md) (`STH_war_story.3`)

### Flags set

`romulan_war_started`

## Triggered By (1)

Events that fire this event:

- [`STH_war_story.1`](https://www.stnewhorizons.org/ai/events/STH_war_story.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Distress call from \[event_target:rom_earth_war_unity_ship_1.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.3.md) (`STH_war_story.3`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 17.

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
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [`STH_babel.12`](https://www.stnewhorizons.org/ai/events/STH_babel.12.md)
- depth 16: [`STH_war_story.1`](https://www.stnewhorizons.org/ai/events/STH_war_story.1.md)
- depth 17: [Threats to Romulus](https://www.stnewhorizons.org/ai/events/STH_war_story.2.md) (`STH_war_story.2`) <- **this event**

## Flags set by this event

`romulan_earth_war_united_no`, `romulan_war_started`, `valdore_romulan_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
