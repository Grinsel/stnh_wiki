# Demons

- **Type:** Event
- **ID:** `STH_united_earth_story.214`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.214](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.214)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Demons (text key `STH_united_earth_story.214.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_unity_symbol` ([image](https://www.stnewhorizons.org/pictures/unity_symbol.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

After the installation of the new pro-\[root.GetSpeciesName\] government on \[root.capital.GetName\] a new discussion has broken out among the political leaders of \[root.GetName\]. While traditionally \[root.GetName\] has always advocated for an isolationist foreign policy, a small faction within the organization believes that the only way for the \[root.GetSpeciesName\] species to survive is not only to fortify the borders and keep all aliens out, but to actively expand those borders in order to secure more living space.

\[ruler.GetTitle\] \[ruler.GetName\] could potentially ally with this supremacist faction and change the foreign policy, but it would require a considerable amount of Influence.

## Options (2)

1. Isolationism.
2. Supremacism.

## Option 1 of 2: Isolationism.

Button text key: `STH_united_earth_story.214.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 24`
  - `min = 350`
  - `max = 2000`

## Option 2 of 2: Supremacism.

Button text key: `STH_united_earth_story.214.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 100

### Effects

- Medium Fixed Unity Cost: **yes**
- Shift Ethic: Militarist
- ***Behind the scenes:***
  - **Repeat while:**
    - `count = 3`
    - **Random Owned Pop Group:**
      - **Where:**
        - Is the same species as The root scope -> The species
        - **Not:** Has **Militarist** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Militarist
        - +1 PERCENTAGE

## Triggered By (1)

Events that fire this event:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`) - via option 1 "Excellent."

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
- depth 19: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`)
- depth 20: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.214.md) (`STH_united_earth_story.214`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
