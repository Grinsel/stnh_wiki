# Wind of Change

- **Type:** Event
- **ID:** `STH_united_earth_story.219`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.219](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.219)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Wind of Change (text key `STH_united_earth_story.219.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A few decades ago a new political regime has been installed on \[root.capital.GetName\]. And although the current government led by \[ruler.GetTitle\] \[ruler.GetName\] is still true to John Paxton's vision, the political landscape both within \[root.GetName\] and in the galaxy at the whole is very different from what it used to be back then. A small faction within \[root.GetName\] voices its concern that continuing the current policy of xenophobia will inevitably lead to the destruction of \[root.GetName\]. \[ruler.GetTitle\] \[ruler.GetName\] could potentially ally with this xenoist faction and reform the political regime, but it would require a considerable amount of Influence.

## Description variant 2 of 2

A few decades ago a new political regime has been installed on \[root.capital.GetName\]. And although the current government led by \[ruler.GetTitle\] \[ruler.GetName\] does not believe in xenophobic ideas as fervently, in the eyes of foreign powers \[root.GetName\] is still the same humanocentric state it used to be back then. An ever-growing faction within \[root.GetName\] advocates for the removal of the pro-xenophobic symbols, as it would show the rest of the galaxy that \[root.capital.GetName\] is perhaps not as xenophobic as they choose to believe. \[ruler.GetTitle\] \[ruler.GetName\] could potentially ally with this faction and reform the political regime, but it would require a small amount of Influence.

## Options (4)

1. Reform the government.
2. Reform the government.
3. There's no need for all this.
4. Ask again in six months.

## Option 1 of 4: Reform the government.

Button text key: `STH_united_earth_story.219.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 100

### Shows if

The option is only shown if:

- Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- Medium Fixed Unity Cost: **yes**
- Shift Ethic: Xenophile
- Create United Earth Country: **yes**

## Option 2 of 4: Reform the government.

Button text key: `STH_united_earth_story.219.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 25

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- Tiny Fixed Unity Cost: **yes**
- Create United Earth Country: **yes**

## Option 3 of 4: There's no need for all this.

Button text key: `STH_united_earth_story.219.c`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`
  - `min = 700`
  - `max = 4000`

## Option 4 of 4: Ask again in six months.

Button text key: `STH_united_earth_story.219.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.219](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.219.md) after 180 days

### Triggers events

- [Wind of Change](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.219.md) (`STH_united_earth_story.219`)

## Triggered By (2)

Events that fire this event:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`) - via option 1 "Excellent."
- [Wind of Change](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.219.md) (`STH_united_earth_story.219`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Wind of Change](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.219.md) (`STH_united_earth_story.219`) - from option 4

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
- depth 20: [Wind of Change](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.219.md) (`STH_united_earth_story.219`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
