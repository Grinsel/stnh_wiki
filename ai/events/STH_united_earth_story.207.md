# Demons

- **Type:** Event
- **ID:** `STH_united_earth_story.207`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.207](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.207)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Demons (text key `STH_united_earth_story.207.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terraPrime5` ([image](https://www.stnewhorizons.org/pictures/terraPrime5.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

John Paxton - the former administrator of Orpheus station has emerged from hiding in a dramatic fashion on Mars. Having taken control of planetary broadcast facilities and the Verteron Array, Paxton declares open revolt against the \[root.GetName\] government, accusing \[ruler.GetTitle\] \[ruler.GetName\] of surrendering the future of \[root.Capital.GetName\] to alien powers.

The rebellion - calling itself the Terra Prime movement - has threatened to fire on Starfleet Command using the Verteron Array, unless all non-\[root.GetSpeciesNamePlural\] leave the \[root.Capital.GetName\] space. Terra Prime has a modest support from people of the \[root.GetName\], however it appears the disruption to Paxton's operations on Orpheus have forced him to reveal the rebellion sooner than expected.

\[Ruler.GetTitle\] \[Ruler.GetName\] is presented with two options in the current situation. Sending a strike team to capture the Verteron Array offers both high risks and high reward. A somewhat safer option is to send a diplomat to the negotiation table and try to reach a compromise with Paxton.

## Description variant 2 of 2

John Paxton - the former administrator of Orpheus station has emerged from hiding in a dramatic fashion on Mars. Having taken control of planetary broadcast facilities and the Verteron Array, Paxton declares open revolt against the \[root.GetName\] government, accusing \[ruler.GetTitle\] \[ruler.GetName\] of surrendering the future of \[root.Capital.GetName\] to alien powers.

The rebellion - calling itself the Terra Prime movement - has threatened to fire on Starfleet Command using the Verteron Array, unless all non-\[root.GetSpeciesNamePlural\] leave the \[root.Capital.GetName\] space. Terra Prime has a sizable support from people of the \[root.GetName\], as well as a number of military, political and corporate backers.

\[Ruler.GetTitle\] \[Ruler.GetName\] is presented with two options in the current situation. Sending a strike team to capture the Verteron Array offers both high risks and high reward. A somewhat safer option is to send a diplomat to the negotiation table and try to reach a compromise with Paxton.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Mars
  - Remember this globally as target *"mars"*

## Options (3)

1. Prepare to negotiate with Terra Prime.
2. Send in the MACOs.
3. Send in the MACOs.

## Option 1 of 3: Prepare to negotiate with Terra Prime.

Button text key: `STH_united_earth_story.207.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Negotiate with Terra Prime
  - Location: Event Target:Mars
  - Owner: Root

## Option 2 of 3: Send in the MACOs.

Button text key: `STH_united_earth_story.207.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Storm the Verteron Array
  - Location: Event Target:Mars
  - Owner: Root

## Option 3 of 3: Send in the MACOs.

Button text key: `STH_united_earth_story.207.b`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Randomly choose one of:**
  - **85:**
    - Trigger event [STH_united_earth_story.217](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md)
  - **20:**
    - Trigger event [STH_united_earth_story.210](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.210.md)

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.210.md) (`STH_united_earth_story.210`)
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md) (`STH_united_earth_story.217`)

## Triggered By (4)

Events that fire this event:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.203.md) (`STH_united_earth_story.203`) - via option 1 "Worrying."
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.204.md) (`STH_united_earth_story.204`) - via option 2 "Investigate further."
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.205.md) (`STH_united_earth_story.205`) - via option 1 "Worrying."
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.206.md) (`STH_united_earth_story.206`) - via option 1 "Worrying."

## Triggers (2)

Events this event fires:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.210.md) (`STH_united_earth_story.210`) - from option 3
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md) (`STH_united_earth_story.217`) - from option 3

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
- depth 19: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md) (`STH_united_earth_story.217`)
- depth 20: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) (`STH_united_earth_story.207`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
