# STH_babel.31

- **Type:** Event
- **ID:** `STH_babel.31`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.31](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_federation_babel_events.txt`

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
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalVulcan1"
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalEarth1"
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalTellar1"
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
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalVulcan1"
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalAndor1"
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalTellar1"
  - Trigger event [STH_babel.32](https://www.stnewhorizons.org/ai/events/STH_babel.32.md) after 10 days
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
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalEarth1"
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalAndor1"
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalTellar1"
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
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalEarth1"
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalAndor1"
  - Apply opinion modifier *"triggered_babel"* towards Target "rivalVulcan1"

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
  - Trigger event [STH_babel.32](https://www.stnewhorizons.org/ai/events/STH_babel.32.md) after 10 days

## Triggered By (1)

Events that fire this event:

- [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md) <- **this event**

## Flags set by this event

`babel_conf_started`, `babel_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
