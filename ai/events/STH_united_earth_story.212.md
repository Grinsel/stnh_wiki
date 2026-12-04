# Demons

- **Type:** Event
- **ID:** `STH_united_earth_story.212`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.212](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.212)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Demons (text key `STH_united_earth_story.212.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terraPrime8` ([image](https://www.stnewhorizons.org/pictures/terraPrime8.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Finally the political crisis on \[root.capital.GetName\] has been resolved. With the dissolution of the old government a new one will soon take its place with John Paxton himself as \[ruler.GetTitle\]. Furthemore it was decided to rename the country to \[root.GetName\], as it would symbolise how vital \[root.capital.GetName\] and the \[root.GetSpeciesName\] species are to the new regime.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Create Terra Prime Country: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *Terra Prime organization appears to be a political powerhouse for now, but only future will tell how long will it last.* (key `STH_united_earth_story.212.a.tooltip`)

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 18`
  - `min = 250`
  - `max = 1500`
- End event chain: *"terra_prime_chain"*
- ***Behind the scenes:***
  - **The capital planet:**
    - **If the following is true:**
      - Has active modifier **Enforcing Diversity**
    - **Then do:**
      - Remove modifier **"Enforcing Diversity"**
    - **If the following is true:**
      - Has active modifier **Enforcing Uniformity**
    - **Then do:**
      - Remove modifier **"Enforcing Uniformity"**
    - Apply modifier **"Enforcing Uniformity"** for 3600 days
  - Trigger event [STH_united_earth_story.214](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.214.md)
  - Trigger event [STH_united_earth_story.219](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.219.md) after 18000 days (random delay up to 10800 days)
  - Trigger event [STH_united_earth_story.220](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.220.md) after 30 days

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.214.md) (`STH_united_earth_story.214`)
- [Wind of Change](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.219.md) (`STH_united_earth_story.219`)
- [Dreams of a Blue Planet](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.220.md) (`STH_united_earth_story.220`)

## Triggered By (2)

Events that fire this event:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.208.md) (`STH_united_earth_story.208`) - via option 1 "Surrender."
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.210.md) (`STH_united_earth_story.210`) - via option 1 "Surrender."

## Triggers (3)

Events this event fires:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.214.md) (`STH_united_earth_story.214`) - from option 1
- [Wind of Change](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.219.md) (`STH_united_earth_story.219`) - from option 1
- [Dreams of a Blue Planet](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.220.md) (`STH_united_earth_story.220`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 19.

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
- depth 19: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `terra_prime_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_terraPrime7`
- **Source file:** `STH_united_earth_event_chains.txt`
- **Other events referring to it (4):** [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.202.md) (`STH_united_earth_story.202`), [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.213.md) (`STH_united_earth_story.213`), [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md) (`STH_united_earth_story.217`), [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.218.md) (`STH_united_earth_story.218`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
