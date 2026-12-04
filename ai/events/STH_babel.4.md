# Time to decide the future

- **Type:** Event
- **ID:** `STH_babel.4`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.4](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** Time to decide the future (text key `STH_babel.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_federation_babel_events.txt`

## Description

Thanks to intense negotiations real progress has been made and a major breakthrough has been reached. The question remains - Is it time to build trust and look at each other in a positive light or do we forge ahead alone?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"babel_conf_complete"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this globally as target *"babelAndor1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Remember this globally as target *"babelEarth1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - Remember this globally as target *"babelTellar1"*
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Remember this globally as target *"babelVulcan1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this globally as target *"rivalAndor2"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
    - **Not:** Country flag *"terra_prime"* is set
  - Remember this globally as target *"rivalEarth2"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - Remember this globally as target *"rivalTellar2"*
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Remember this globally as target *"rivalVulcan2"*

## Options (2)

1. Let us forge a new future together.
2. We stand alone. Let the rivalry begin.

## Option 1 of 2: Let us forge a new future together.

Button text key: `STH_babel.4.a`

**Tooltip:** *Opinions improved amongst conference attendees.* (key `STH_babel.4.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set
    - Apply opinion modifier *"triggered_babel"* towards Target "babelVulcan1"
    - Apply opinion modifier *"triggered_babel"* towards Target "babelEarth1"
    - Apply opinion modifier *"triggered_babel"* towards Target "babelTellar1"
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_earth"* is set
      - **Not:** Country flag *"terra_prime"* is set
    - Apply opinion modifier *"triggered_babel"* towards Target "babelVulcan1"
    - Apply opinion modifier *"triggered_babel"* towards Target "babelTellar1"
    - Apply opinion modifier *"triggered_babel"* towards Target "babelAndor1"
  - **Pick a random country:**
    - **Where:**
      - Country flag *"tellarian_technocracy"* is set
    - Apply opinion modifier *"triggered_babel"* towards Target "babelVulcan1"
    - Apply opinion modifier *"triggered_babel"* towards Target "babelEarth1"
    - Apply opinion modifier *"triggered_babel"* towards Target "babelAndor1"
  - **Pick a random country:**
    - **Where:**
      - Is a Vulcan story empire
    - Apply opinion modifier *"triggered_babel"* towards Target "babelAndor1"
    - Apply opinion modifier *"triggered_babel"* towards Target "babelEarth1"
    - Apply opinion modifier *"triggered_babel"* towards Target "babelTellar1"
- ***Behind the scenes:***
  - Trigger event [STH_babel.5](https://www.stnewhorizons.org/ai/events/STH_babel.5.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Babel Summit Complete](https://www.stnewhorizons.org/ai/events/STH_babel.5.md) (`STH_babel.5`)

## Option 2 of 2: We stand alone. Let the rivalry begin.

Button text key: `STH_babel.4.b`

**Tooltip:** *Conference attendees are outraged.* (key `STH_babel.4.b.tooltip`)

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**
- Remove country flag *"babel_conf_started"*
- ***Behind the scenes:***
  - Trigger event [STH_babel.22](https://www.stnewhorizons.org/ai/events/STH_babel.22.md) after 3 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalVulcan2"
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalTellar2"
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalEarth2"
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_earth"* is set
      - **Not:** Country flag *"terra_prime"* is set
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalVulcan2"
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalAndor2"
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalTellar2"
  - **Pick a random country:**
    - **Where:**
      - Is a Vulcan story empire
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalAndor2"
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalEarth2"
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalTellar2"
  - **Pick a random country:**
    - **Where:**
      - Country flag *"tellarian_technocracy"* is set
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalEarth2"
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalVulcan2"
    - Apply opinion modifier *"opinion_outraged"* towards Target "rivalAndor2"

### Triggers events

- [Babel Conference Complete](https://www.stnewhorizons.org/ai/events/STH_babel.22.md) (`STH_babel.22`)

## Triggered By (1)

Events that fire this event:

- [Welcome to the Babel Summit](https://www.stnewhorizons.org/ai/events/STH_babel.2.md) (`STH_babel.2`) - via option 1 "It's time to put old rivalries aside."

## Triggers (2)

Events this event fires:

- [Babel Summit Complete](https://www.stnewhorizons.org/ai/events/STH_babel.5.md) (`STH_babel.5`) - from option 1
- [Babel Conference Complete](https://www.stnewhorizons.org/ai/events/STH_babel.22.md) (`STH_babel.22`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 18.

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
- depth 17: [Babel Summit Complete](https://www.stnewhorizons.org/ai/events/STH_babel.5.md) (`STH_babel.5`)
- depth 18: [Time to decide the future](https://www.stnewhorizons.org/ai/events/STH_babel.4.md) (`STH_babel.4`) <- **this event**

## Flags set by this event

`babel_conf_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
