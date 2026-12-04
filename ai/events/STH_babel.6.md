# The Coalition of Planets

- **Type:** Event
- **ID:** `STH_babel.6`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.6](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** The Coalition of Planets (text key `STH_babel.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_federation_babel_events.txt`

## Description

The government of \[Root.owner.GetName\] back on \[Root.capital_scope.GetName\] has approved the proposal to form an interstate alliance of like minded governments across the Alpha and Beta quadrants. This alliance will be the first steps to bringing peace and security to the powers involved. Each government will need to vote on the process and the conference will reconvene in ten days to decide on their future.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this globally as target *"babelAndor_invite"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Remember this globally as target *"babelEarth_invite"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - Remember this globally as target *"babelTellar_invite"*
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Remember this globally as target *"babelVulcan_invite"*

## Options (1)

1. Invite the other members.

## Option 1 of 1: Invite the other members.

Button text key: `STH_babel.6.a`

### Effects

- **The owner:**
  - Medium Fixed Influence Reward: **yes**
- Trigger event [STH_babel.12](https://www.stnewhorizons.org/ai/events/STH_babel.12.md) after 10 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Trigger event [STH_babel.21](https://www.stnewhorizons.org/ai/events/STH_babel.21.md) after 1 days
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Trigger event [STH_babel.21](https://www.stnewhorizons.org/ai/events/STH_babel.21.md) after 1 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set OR Country flag *"united_human_remnant"* is set
  - Trigger event [STH_babel.21](https://www.stnewhorizons.org/ai/events/STH_babel.21.md) after 1 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - Trigger event [STH_babel.21](https://www.stnewhorizons.org/ai/events/STH_babel.21.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [`STH_babel.12`](https://www.stnewhorizons.org/ai/events/STH_babel.12.md)
- [Vote to form a new alliance](https://www.stnewhorizons.org/ai/events/STH_babel.21.md) (`STH_babel.21`)

## Triggered By (1)

Events that fire this event:

- [Babel Summit Complete](https://www.stnewhorizons.org/ai/events/STH_babel.5.md) (`STH_babel.5`) - via option 2 "Propose an alliance"

## Triggers (2)

Events this event fires:

- [`STH_babel.12`](https://www.stnewhorizons.org/ai/events/STH_babel.12.md) - from option 1
- [Vote to form a new alliance](https://www.stnewhorizons.org/ai/events/STH_babel.21.md) (`STH_babel.21`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 15: [`STH_babel.12`](https://www.stnewhorizons.org/ai/events/STH_babel.12.md)
- depth 16: [The Coalition of Planets](https://www.stnewhorizons.org/ai/events/STH_babel.6.md) (`STH_babel.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
