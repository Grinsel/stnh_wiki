# Babel Summit Complete

- **Type:** Event
- **ID:** `STH_babel.5`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.5](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** Babel Summit Complete (text key `STH_babel.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_federation_babel_events.txt`

## Description

The conference comes to an end with all sides wary of this new direction but optimistic. Perhaps the time to cement the deal with a secure coalition draws near and we can look towards the future together.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"babel_conf_complete"*
- Set country flag *"babel_one_success"*
- Remove country flag *"babel_conf_started"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - **Every War:**
    - **Where:**
      - **Any War Participant:**
        - Is the same as Target "united earth"
    - Remove War Participant: Event Target:United Earth
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - **Every War:**
    - **Where:**
      - **Any War Participant:**
        - Is the same as Target "andorian empire"
    - Remove War Participant: Event Target:Andorian Empire
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - **Every War:**
    - **Where:**
      - **Any War Participant:**
        - Is the same as Target "vulcan high command"
    - Remove War Participant: Event Target:Vulcan High Command
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - **Every War:**
    - **Where:**
      - **Any War Participant:**
        - Is the same as Target "tellarian technocracy"
    - Remove War Participant: Event Target:Tellarian Technocracy

## Options (2)

1. Peace has been secured for now.
2. Propose an alliance

## Option 1 of 2: Peace has been secured for now.

Button text key: `STH_babel.5.a`

### Effects

- **The owner:**
  - Medium Fixed Influence Reward: **yes**

## Option 2 of 2: Propose an alliance

Button text key: `STH_babel.5.b`

### Effects

- **The owner:**
  - Medium Fixed Influence Reward: **yes**
- Trigger event [STH_babel.6](https://www.stnewhorizons.org/ai/events/STH_babel.6.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [The Coalition of Planets](https://www.stnewhorizons.org/ai/events/STH_babel.6.md) (`STH_babel.6`)

## Triggered By (1)

Events that fire this event:

- [Time to decide the future](https://www.stnewhorizons.org/ai/events/STH_babel.4.md) (`STH_babel.4`) - via option 1 "Let us forge a new future together."

## Triggers (1)

Events this event fires:

- [The Coalition of Planets](https://www.stnewhorizons.org/ai/events/STH_babel.6.md) (`STH_babel.6`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 17.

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
- depth 16: [The Coalition of Planets](https://www.stnewhorizons.org/ai/events/STH_babel.6.md) (`STH_babel.6`)
- depth 17: [Babel Summit Complete](https://www.stnewhorizons.org/ai/events/STH_babel.5.md) (`STH_babel.5`) <- **this event**

## Flags set by this event

`babel_one_success`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
