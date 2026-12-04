# Demons

- **Type:** Event
- **ID:** `STH_united_earth_story.203`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.203](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Demons (text key `STH_united_earth_story.203.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terraPrime8` ([image](https://www.stnewhorizons.org/pictures/terraPrime8.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

As more and more \[root.GetName\] citizens have turned to xenophobia and intolerance of alien visitors, several influential figures across the system have begun to push for changes to \[root.Capital.GetName\]'s historically outward-looking foreign and migration policy.

After failing to convince \[root.GetRulerTitle\] \[root.GetRulerName\] of the need for such a re-alignment, the wealthy industrialist John Paxton has voiced ominous warnings to the stability of the government should it fail to react to public pressure.

Following a singularly heated debate, Paxton was reported to have stormed from the \[root.Capital.GetName\] parliament building, vowing to bring the \[Ruler.GetTitle\] to account.

Paxton was last seen boarding a private transport to the Mars colony.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"strong_terra_prime"*
- **The capital planet:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Is the same species as Root -> Species
      - **Not:** Has **Xenophobe** ethic
    - **Pop Group Transfer Ethic:**
      - $CURRENT$: This
      - ETHOS: Xenophobe
      - +1 PERCENTAGE

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `STH_united_earth_story.203.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.207](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) after 30 days (random delay up to 30 days)

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) (`STH_united_earth_story.207`)

## Triggered By (1)

Events that fire this event:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.202.md) (`STH_united_earth_story.202`) - via option 1 "Disregard the incident."

## Triggers (1)

Events this event fires:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) (`STH_united_earth_story.207`) - from option 1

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
- depth 21: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.203.md) (`STH_united_earth_story.203`) <- **this event**

## Flags set by this event

`strong_terra_prime`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
