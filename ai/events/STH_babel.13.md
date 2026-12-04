# The Coalition of Planets Formed

- **Type:** Event
- **ID:** `STH_babel.13`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.13](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** The Coalition of Planets Formed (text key `STH_babel.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_babel_events.txt`

## Description

Today is a momentous day, the major powers of the Alpha and Beta Quadrant have formed a strategic alliance with the goal of tackling issues together and securing the safety of

\[cop_earth.GetName\]

\[cop_vulcan.GetName\]

\[cop_andoria.GetName\]

\[cop_tellar.GetName\]

These states will move forward together and face their challenges as a united front.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**

## Options (2)

1. Understood.
2. Understood.

## Option 1 of 2: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"united_earth"* is set OR Country flag *"united_human_remnant"* is set
      - Is player-controlled
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"united_earth"* is set OR Country flag *"united_human_remnant"* is set
      - Trigger event [theFederation.999](https://www.stnewhorizons.org/ai/events/theFederation.999.md) after 1500 days (random delay up to 250 days)
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"andorian_empire"* is set
      - Is player-controlled
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"andorian_empire"* is set
      - Trigger event [theFederation.999](https://www.stnewhorizons.org/ai/events/theFederation.999.md) after 1500 days (random delay up to 250 days)
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"tellarian_technocracy"* is set
      - Is player-controlled
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"tellarian_technocracy"* is set
      - Trigger event [theFederation.999](https://www.stnewhorizons.org/ai/events/theFederation.999.md) after 1500 days (random delay up to 250 days)
  - **If the following is true:**
    - **For any country where:**
      - Is a Vulcan story empire
      - Is player-controlled
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Is a Vulcan story empire
      - Trigger event [theFederation.999](https://www.stnewhorizons.org/ai/events/theFederation.999.md) after 1500 days (random delay up to 250 days)
  - **Otherwise:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"united_earth"* is set OR Country flag *"united_human_remnant"* is set
      - Trigger event [theFederation.1](https://www.stnewhorizons.org/ai/events/theFederation.1.md) after 2000 days (random delay up to 250 days)

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- [`theFederation.999`](https://www.stnewhorizons.org/ai/events/theFederation.999.md)

## Option 2 of 2: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set OR Country flag *"united_human_remnant"* is set
  - Trigger event [theFederation.1](https://www.stnewhorizons.org/ai/events/theFederation.1.md) after 60 days (random delay up to 10 days)

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)

## Triggered By (2)

Events that fire this event:

- [`STH_babel.12`](https://www.stnewhorizons.org/ai/events/STH_babel.12.md) - via its own effects (not a specific option)
- [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`) - from option 1, option 2
- [`theFederation.999`](https://www.stnewhorizons.org/ai/events/theFederation.999.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
