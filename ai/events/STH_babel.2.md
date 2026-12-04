# Welcome to the Babel Summit

- **Type:** Event
- **ID:** `STH_babel.2`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.2](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** Welcome to the Babel Summit (text key `STH_babel.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_federation_babel_events.txt`

## Description

The summit is underway and discussions are intense, the subject turns to discussions on old rivalries and grievances. Relations between Vulcan, Andor and Tellar have fluctuated over the years and many consider Earth too young to be trusted. How can peace be built with so much history?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"babel_started"*
- Set country flag *"babel_conf_started"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Babel
  - Remember this as target *"babelLocation"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this globally as target *"rivalAndor1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
    - **Not:** Country flag *"terra_prime"* is set
  - Remember this globally as target *"rivalEarth1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - Remember this globally as target *"rivalTellar1"*
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Remember this globally as target *"rivalVulcan1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this globally as target *"babelAndor"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
    - **Not:** Country flag *"terra_prime"* is set
  - Remember this globally as target *"babelEarth"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - Remember this globally as target *"babelTellar"*
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Remember this globally as target *"babelVulcan"*

## Options (2)

1. It's time to put old rivalries aside.
2. There is no common ground, we cannot continue.

## Option 1 of 2: It's time to put old rivalries aside.

Button text key: `STH_babel.2.a`

**Tooltip:** *Rivalries end between all parties.* (key `STH_babel.2.a.tooltip`)

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - End Rivalry: Event Target:RivalVulcan1
  - End Rivalry: Event Target:RivalTellar1
  - End Rivalry: Event Target:RivalEarth1
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalVulcan1
    - Modifier: Our Rival
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalTellar1
    - Modifier: Our Rival
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalEarth1
    - Modifier: Our Rival
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
    - **Not:** Country flag *"terra_prime"* is set
  - End Rivalry: Event Target:RivalVulcan1
  - End Rivalry: Event Target:RivalAndor1
  - End Rivalry: Event Target:RivalTellar1
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalVulcan1
    - Modifier: Our Rival
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalTellar1
    - Modifier: Our Rival
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalAndor1
    - Modifier: Our Rival
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - End Rivalry: Event Target:RivalAndor1
  - End Rivalry: Event Target:RivalTellar1
  - End Rivalry: Event Target:RivalEarth1
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalEarth1
    - Modifier: Our Rival
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalTellar1
    - Modifier: Our Rival
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalAndor1
    - Modifier: Our Rival
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
  - End Rivalry: Event Target:RivalEarth1
  - End Rivalry: Event Target:RivalVulcan1
  - End Rivalry: Event Target:RivalAndor1
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalEarth1
    - Modifier: Our Rival
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalVulcan1
    - Modifier: Our Rival
  - **Remove Opinion Modifier:**
    - Who: Event Target:RivalAndor1
    - Modifier: Our Rival
- ***Behind the scenes:***
  - Trigger event [STH_babel.4](https://www.stnewhorizons.org/ai/events/STH_babel.4.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Time to decide the future](https://www.stnewhorizons.org/ai/events/STH_babel.4.md) (`STH_babel.4`)

## Option 2 of 2: There is no common ground, we cannot continue.

Button text key: `STH_babel.2.b`

**Tooltip:** *The conference ends inconclusively.* (key `STH_babel.2.b.tooltip`)

### Shows if

The option is only shown if:

- Is AI-controlled
- **Not:** Global flag *"sth_ufp_force_on"* is set

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelVulcan"
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelEarth"
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelTellar"
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_earth"* is set
      - **Not:** Country flag *"terra_prime"* is set
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelVulcan"
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelTellar"
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelAndor"
  - **Pick a random country:**
    - **Where:**
      - Country flag *"tellarian_technocracy"* is set
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelVulcan"
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelEarth"
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelAndor"
  - **Pick a random country:**
    - **Where:**
      - Is a Vulcan story empire
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelAndor"
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelTellar"
    - Apply opinion modifier *"triggered_babel_bad"* towards Target "babelEarth"

## Triggers (1)

Events this event fires:

- [Time to decide the future](https://www.stnewhorizons.org/ai/events/STH_babel.4.md) (`STH_babel.4`) - from option 1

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
- depth 15: [`STH_babel.12`](https://www.stnewhorizons.org/ai/events/STH_babel.12.md)
- depth 16: [The Coalition of Planets](https://www.stnewhorizons.org/ai/events/STH_babel.6.md) (`STH_babel.6`)
- depth 17: [Babel Summit Complete](https://www.stnewhorizons.org/ai/events/STH_babel.5.md) (`STH_babel.5`)
- depth 18: [Time to decide the future](https://www.stnewhorizons.org/ai/events/STH_babel.4.md) (`STH_babel.4`)
- depth 19: [Welcome to the Babel Summit](https://www.stnewhorizons.org/ai/events/STH_babel.2.md) (`STH_babel.2`) <- **this event**

## Flags set by this event

`babel_conf_started`, `babel_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
