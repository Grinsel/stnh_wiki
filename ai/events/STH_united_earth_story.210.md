# Demons

- **Type:** Event
- **ID:** `STH_united_earth_story.210`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.210](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.210)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Demons (text key `STH_united_earth_story.210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_planet_beam` ([image](https://www.stnewhorizons.org/pictures/planet_beam.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As threatened, after \[root.GetName\] officials failed to comply with his demands, John Paxton has used the Verteron Array. Destruction of Starfleet Command and the surrounding area has led to a large death toll and \[root.GetName\] has been plunged into chaos. The building itself is ruined and it will be some time before it will be rebuilt and Starfleet can operate at full capacity.

Terra Prime is now the only faction that still keeps political influence, even after the unprecedentedly violent attack on Earth and the threat of further reprisals against anyone who moves against them. John Paxton has demanded not only the deportation of all non-\[root.GetSpeciesNamePlural\], but a complete dismantling of the current political regime on \[root.owner.capital.GetName\]. With the threat of further Verteron Array strikes against Earth, \[ruler.GetTitle\] \[ruler.GetName\] has no other option but to agree to these terms.

## Description variant 2 of 2

As promised, after \[root.GetName\] officials failed comply with his demands, John Paxton has used the Verteron Array. Destruction of Starfleet Command has led to a huge death toll and \[root.GetName\] has plunged into chaos. The building itself is ruined and it will be some time before it will be rebuilt and Starfleet can operate at full capacity.

Terra Prime appears to be losing political influence after the unprecedentedly violent attack on the Starfleet Command building. As the movement is certainly lacking political power to take complete control over \[root.GetName\], John Paxton has declared the secession of planet Mars, on which Terra Prime could install the humanocentric isolationist regime they desire. However, as the situation on Earth is far from stable, \[ruler.GetTitle\] \[ruler.GetName\] could potentially offer a complete surrender, if for whatever reason this is what \[ruler.GetSheHe\] wants to do.

## Options (2)

1. Surrender.
2. Settle a status quo.

## Option 1 of 2: Surrender.

Button text key: `STH_united_earth_story.210.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.212](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.1`

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`)

## Option 2 of 2: Settle a status quo.

Button text key: `STH_united_earth_story.210.b`

### Requires

The option can only be picked if:

- **Not:** Country flag *"strong_terra_prime"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.213](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.213.md)

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.213.md) (`STH_united_earth_story.213`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The capital planet:**
  - Add deposit: **Starfleet Command Ruins**
  - +20 Add Planet Devastation
  - **Random Owned Pop Group:**
    - Kill Single Pop: **yes**

## Triggered By (3)

Events that fire this event:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) (`STH_united_earth_story.207`) - via option 3 "Send in the MACOs."
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.209.md) (`STH_united_earth_story.209`) - via option 1 "Terrible news..."
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.215.md) (`STH_united_earth_story.215`) - via option 1 "Terrible news..."

## Triggers (2)

Events this event fires:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`) - from option 1
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.213.md) (`STH_united_earth_story.213`) - from option 2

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
- depth 20: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.210.md) (`STH_united_earth_story.210`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
