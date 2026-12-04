# Threats to the Raptors Rule

- **Type:** Event
- **ID:** `STH_war_story.30`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.30](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Threats to the Raptors Rule (text key `STH_war_story.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

My Praetor, the threat that both the military and Tal Shiar have been warning you of has finally come to haunt us. The Coalition of our enemies has finally formally united to form a new major power, calling themselves the United Federation of Planets. A despicable name for a weak entity, but our intelligence reports clearly show that this Federation is still looking to recruit. Before long they will be the major power in the Alpha/Beta Quadrants and an unstoppable danger to the Star Empire.

We demand that now is the time to act and inflict damage onto them whilst they are still unifying their efforts into a single body.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- Global flag *"earth_romulan_war_pending"* is set
- Is Tng Era: **no**
- Sth Random Maps: **no**
- Sth Lore Maps: **no**
- Years passed: fewer than 50
- Country flag *"romulan_star_empire"* is set
- **For any neighboring country where:**
  - Country flag *"united_federation_of_planets"* is set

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

1. What do you propose Commander?
2. Romulus will not follow this path.
3. Destroy them.

## Option 1 of 3: What do you propose Commander?

Button text key: `STH_war_story.30.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Swift action, and strikes against their worlds to warn other empires that this Federation cannot protect them.

## Option 2 of 3: Romulus will not follow this path.

Button text key: `STH_war_story.30.b`

### Effects

- Set country flag *"romulan_earth_war_nuke_no"*

### Flags set

`romulan_earth_war_nuke_no`

## Option 3 of 3: Destroy them.

Button text key: `STH_war_story.30.c`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_war_story.31](https://www.stnewhorizons.org/ai/events/STH_war_story.31.md) after 60 days (random delay up to 30 days)
  - Trigger event [STH_war_story.37](https://www.stnewhorizons.org/ai/events/STH_war_story.37.md) after 200 days (random delay up to 30 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x1000)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [`STH_war_story.31`](https://www.stnewhorizons.org/ai/events/STH_war_story.31.md)
- [Another Planet under attack!](https://www.stnewhorizons.org/ai/events/STH_war_story.37.md) (`STH_war_story.37`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [New leaders to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.15.md) (`theFederation.15`) - via option 1 "Welcome to the Federation's service."

## Triggers (2)

Events this event fires:

- [`STH_war_story.31`](https://www.stnewhorizons.org/ai/events/STH_war_story.31.md) - from option 3
- [Another Planet under attack!](https://www.stnewhorizons.org/ai/events/STH_war_story.37.md) (`STH_war_story.37`) - from option 3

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
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`)
- depth 18: [`theFederation.14`](https://www.stnewhorizons.org/ai/events/theFederation.14.md)
- depth 19: [Starfleet Command](https://www.stnewhorizons.org/ai/events/theFederation.16.md) (`theFederation.16`)
- depth 20: [New leaders to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.15.md) (`theFederation.15`)
- depth 21: [Threats to the Raptors Rule](https://www.stnewhorizons.org/ai/events/STH_war_story.30.md) (`STH_war_story.30`) <- **this event**

## Flags set by this event

`romulan_earth_war_nuke_no`, `valdore_romulan_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
