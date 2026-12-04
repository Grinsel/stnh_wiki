# Mars and Earth Reunification

- **Type:** Event
- **ID:** `STH_united_earth_story.221`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.221](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.221)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Mars and Earth Reunification (text key `STH_united_earth_story.221.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_marsSpace` ([image](https://www.stnewhorizons.org/pictures/marsSpace.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

With Terra Prime defeated, the politicians on Earth are keen to once again unite the Sol system and integrate Mars and Earth back under one banner.

## Trigger Conditions

The event can only fire if:

- **For any country where:**
  - Country flag *"terra_prime"* is set

## Options (3)

1. Reunite Earth and Mars.
2. Remain Separate.
3. Ask again in six months.

## Option 1 of 3: Reunite Earth and Mars.

Button text key: `STH_united_earth_story.221.a`

**Tooltip:** *Begin the situation that will prepare our diplomats to bring back into the banner of \[Root.GetName\].* (key `STH_united_earth_story.221.a.tooltip`)

### Requires

The option can only be picked if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Sol Mars
  - Has Observation Outpost: **yes**
  - **Observation Outpost:**
    - Has Mission: Terra Prime Reunification

### Effects

- **Start Situation:**
  - Type: Earth & Mars Reunification

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- Base priority: 100

## Option 2 of 3: Remain Separate.

Button text key: `STH_united_earth_story.221.b`

**Tooltip:** *Rejecting will lose you the chance to peacefully reunite Earth and Mars.* (key `STH_united_earth_story.221.b.tooltip`)

## Option 3 of 3: Ask again in six months.

Button text key: `STH_united_earth_story.221.c`

### Effects

- Trigger event [STH_united_earth_story.221](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.221.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- Base priority: 0

### Triggers events

- [Mars and Earth Reunification](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.221.md) (`STH_united_earth_story.221`)

## Triggered By (2)

Events that fire this event:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.218.md) (`STH_united_earth_story.218`) - via option 1 "Excellent."
- [Mars and Earth Reunification](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.221.md) (`STH_united_earth_story.221`) - via option 3 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Mars and Earth Reunification](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.221.md) (`STH_united_earth_story.221`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 20.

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
- depth 19: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.218.md) (`STH_united_earth_story.218`)
- depth 20: [Mars and Earth Reunification](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.221.md) (`STH_united_earth_story.221`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
