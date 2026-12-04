# Demons

- **Type:** Event
- **ID:** `STH_united_earth_story.208`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.208](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.208)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Demons (text key `STH_united_earth_story.208.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

After a few rounds of heated negotiations, \[root.leader.GetName\] and John Paxton have agreed on a reasonable list of terms that would satisfy the Terra Prime movement. As the movement is gaining more and more political power every day, Paxton have demanded not only the deportation of all non-\[root.GetSpeciesNamePlural\], but a complete dismantling of the current political regime on \[root.owner.capital.GetName\]. \[root.leader.GetName\] has no other option, but to agree to these terms.

## Description variant 2 of 2

After a few rounds of heated negotiations, \[root.leader.GetName\] and John Paxton have agreed on a reasonable list of terms that would satisfy the Terra Prime movement. As the movement is certainly lacking political power to take complete control over \[root.owner.GetName\], Paxton have agreed to the secession of planet Mars, on which Terra Prime could install the humanocentric isolationist regime they desire. However, \[root.leader.GetName\] also has the power to offer a complete surrender, if for whatever reason this is what \[root.leader.GetSheHe\] wants to do.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Abort Special Project:**
    - Type: Storm the Verteron Array
    - Location: Event Target:Mars

## Options (2)

1. Surrender.
2. Settle a status quo.

## Option 1 of 2: Surrender.

Button text key: `STH_united_earth_story.208.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_united_earth_story.212](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.5`

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`)

## Option 2 of 2: Settle a status quo.

Button text key: `STH_united_earth_story.208.b`

### Requires

The option can only be picked if:

- **None of the following:**
  - **The owner:**
    - Country flag *"strong_terra_prime"* is set

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_united_earth_story.213](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.213.md)

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.213.md) (`STH_united_earth_story.213`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The leader:**
  - +500 Add Experience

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
- depth 20: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.208.md) (`STH_united_earth_story.208`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
