# Vote to form a new alliance

- **Type:** Event
- **ID:** `STH_babel.21`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.21](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** Vote to form a new alliance (text key `STH_babel.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_federation_babel_events.txt`

## Description

Following on from the success at the Babel Conference the ambassadors and representatives from each ot the major powers have drawn up a proposal to form an interstate alliance for mutual protection and assurance. Signing this agreement will mean the termination of any existing agreements and a commitment to joining the Coalition of Planets. This may open the way to further strengthening of this relationship.

## Options (8)

1. Vote Yes.
2. Vote No.
3. Vote Yes.
4. Vote No.
5. Vote Yes.
6. Vote No.
7. Vote Yes.
8. Vote No.

## Option 1 of 8: Vote Yes.

Button text key: `STH_babel.21.a`

### Shows if

The option is only shown if:

- Country flag *"united_earth"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set OR Country flag *"united_human_remnant"* is set
  - Remember this globally as target *"cop_earth"*
- Set country flag *"cop_earth"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`cop_earth`

## Option 2 of 8: Vote No.

Button text key: `STH_babel.21.b`

### Effects

- Set country flag *"cop_earth_rejected"*

### Flags set

`cop_earth_rejected`

## Option 3 of 8: Vote Yes.

Button text key: `STH_babel.21.c`

### Shows if

The option is only shown if:

- Is a Vulcan story empire

### Effects

- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Remember this globally as target *"cop_vulcan"*
- Set country flag *"cop_vulcan"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`cop_vulcan`

## Option 4 of 8: Vote No.

Button text key: `STH_babel.21.d`

### Shows if

The option is only shown if:

- Is a Vulcan story empire

### Effects

- Set country flag *"cop_vulcan_rejected"*

### Flags set

`cop_vulcan_rejected`

## Option 5 of 8: Vote Yes.

Button text key: `STH_babel.21.e`

### Shows if

The option is only shown if:

- Country flag *"andorian_empire"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this globally as target *"cop_andoria"*
- Set country flag *"cop_andoria"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`cop_andoria`

## Option 6 of 8: Vote No.

Button text key: `STH_babel.21.f`

### Shows if

The option is only shown if:

- Country flag *"andorian_empire"* is set

### Effects

- Set country flag *"cop_andoria_rejected"*

### Flags set

`cop_andoria_rejected`

## Option 7 of 8: Vote Yes.

Button text key: `STH_babel.21.g`

### Shows if

The option is only shown if:

- Country flag *"tellarian_technocracy"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - Remember this globally as target *"cop_tellar"*
- Set country flag *"cop_tellar"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`cop_tellar`

## Option 8 of 8: Vote No.

Button text key: `STH_babel.21.h`

### Shows if

The option is only shown if:

- Country flag *"tellarian_technocracy"* is set

### Effects

- Set country flag *"cop_tellar_rejected"*

### Flags set

`cop_tellar_rejected`

## Triggered By (1)

Events that fire this event:

- [The Coalition of Planets](https://www.stnewhorizons.org/ai/events/STH_babel.6.md) (`STH_babel.6`) - via option 1 "Invite the other members."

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
- depth 17: [Vote to form a new alliance](https://www.stnewhorizons.org/ai/events/STH_babel.21.md) (`STH_babel.21`) <- **this event**

## Flags set by this event

`cop_andoria`, `cop_andoria_rejected`, `cop_earth`, `cop_earth_rejected`, `cop_tellar`, `cop_tellar_rejected`, `cop_vulcan`, `cop_vulcan_rejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
