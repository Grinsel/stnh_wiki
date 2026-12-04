# Demons

- **Type:** Event
- **ID:** `STH_united_earth_story.204`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.204](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.204)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Demons (text key `STH_united_earth_story.204.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terraPrime2` ([image](https://www.stnewhorizons.org/pictures/terraPrime2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

What started as a simple inquiry into an upsurge in violence against aliens living and working on Earth has quickly grown beyond the confines of criminal investigation.

\[root.Capital.GetName\] Security has identified a number of commonalities linking the incidents, however the breakthrough came from the brief final testimony provided by a \[root.GetSpeciesName\] conspirator fatally shot. Forensic evidence points to a connection with the Orpheus mining facility on Luna.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Earth Luna
  - Remember this as target *"luna"*

## Options (2)

1. Investigate further.
2. Investigate further.

## Option 1 of 2: Investigate further.

Button text key: `STH_united_earth_story.204.a`

**Tooltip:** *We should send a team to Luna if we want to get to the bottom of this.* (key `STH_united_earth_story.204.a.tooltip`)

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Orpheus mining facility
  - Location: Event Target:Luna
  - Owner: Root

## Option 2 of 2: Investigate further.

Button text key: `STH_united_earth_story.204.b`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Randomly choose one of:**
  - **80:**
    - Trigger event [STH_united_earth_story.207](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md)
  - **20:**
    - Trigger event [STH_united_earth_story.206](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.206.md)

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.206.md) (`STH_united_earth_story.206`)
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) (`STH_united_earth_story.207`)

## Triggered By (1)

Events that fire this event:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.202.md) (`STH_united_earth_story.202`) - via option 2 "Investigate the incident.", option 3 "Things like that will not be tolerated."

## Triggers (2)

Events this event fires:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.206.md) (`STH_united_earth_story.206`) - from option 2
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) (`STH_united_earth_story.207`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 21.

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
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.5.md) (`theFederation.5`)
- depth 18: [Dreams of a Blue Planet](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.220.md) (`STH_united_earth_story.220`)
- depth 19: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md) (`STH_united_earth_story.217`)
- depth 20: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) (`STH_united_earth_story.207`)
- depth 21: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.204.md) (`STH_united_earth_story.204`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
