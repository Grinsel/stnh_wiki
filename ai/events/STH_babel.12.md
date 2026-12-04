# STH_babel.12

- **Type:** Event
- **ID:** `STH_babel.12`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.12](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_babel_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"babel_conf_started"*
- **If the following is true:**
  - Country flag *"united_earth"* is set
- **Then do:**
  - Set country flag *"coalition_of_planets_leader"*
  - Remember this as target *"fed_cop_leader"*
- **Otherwise, if:**
  - Is a Vulcan story empire
- **Then do:**
  - Set country flag *"coalition_of_planets_leader"*
  - Remember this as target *"fed_cop_leader"*
- **Otherwise, if:**
  - Country flag *"andorian_empire"* is set
- **Then do:**
  - Set country flag *"coalition_of_planets_leader"*
  - Remember this as target *"fed_cop_leader"*
- **Otherwise, if:**
  - Country flag *"tellarian_technocracy"* is set
- **Then do:**
  - Set country flag *"coalition_of_planets_leader"*
  - Remember this as target *"fed_cop_leader"*
- **For every country:**
  - **Where:**
    - Has Federation: **yes**
    - Is the same as Target "fed cop leader" OR Country flag *"cop_earth"* is set OR Country flag *"cop_vulcan"* is set OR Country flag *"cop_andoria"* is set OR Country flag *"cop_tellar"* is set
  - **Leave Alliance:**
    - Override Requirements: **yes**
    - Apply Opinion Penalty: **no**
- **Pick a random country:**
  - **Where:**
    - Country flag *"cop_earth"* is set
  - **Leave Alliance:**
    - Override Requirements: **yes**
    - Apply Opinion Penalty: **no**
  - **Join Alliance:**
    - Who: Event Target:Fed Cop Leader
    - Override Requirements: **yes**
  - Remember this as target *"cop_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cop_vulcan"* is set
  - **Leave Alliance:**
    - Override Requirements: **yes**
    - Apply Opinion Penalty: **no**
  - **Join Alliance:**
    - Who: Event Target:Fed Cop Leader
    - Override Requirements: **yes**
  - Remember this as target *"cop_2"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cop_andoria"* is set
  - **Leave Alliance:**
    - Override Requirements: **yes**
    - Apply Opinion Penalty: **no**
  - **Join Alliance:**
    - Who: Event Target:Fed Cop Leader
    - Override Requirements: **yes**
  - Remember this as target *"cop_3"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cop_tellar"* is set
  - **Leave Alliance:**
    - Override Requirements: **yes**
    - Apply Opinion Penalty: **no**
  - **Join Alliance:**
    - Who: Event Target:Fed Cop Leader
    - Override Requirements: **yes**
  - Remember this as target *"cop_4"*
- **The federation:**
  - Set Federation Type: Coalition of Planets
  - Rename to **"Coalition Of Planets"**
- Set Federation Leader: Event Target:Fed Cop Leader
- Trigger event [STH_babel.13](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) after 2 days
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has Established Contact: Root
      - **Not:** Is the same as The root scope
    - Trigger event [STH_babel.14](https://www.stnewhorizons.org/ai/events/STH_babel.14.md) after 2 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_war_story.1](https://www.stnewhorizons.org/ai/events/STH_war_story.1.md) after 360 days (random delay up to 30 days)

## Triggered By (1)

Events that fire this event:

- [The Coalition of Planets](https://www.stnewhorizons.org/ai/events/STH_babel.6.md) (`STH_babel.6`) - via option 1 "Invite the other members."

## Triggers (3)

Events this event fires:

- [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`) - from the event's own effects (not a specific option)
- [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.14.md) (`STH_babel.14`) - from the event's own effects (not a specific option)
- [`STH_war_story.1`](https://www.stnewhorizons.org/ai/events/STH_war_story.1.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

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
- depth 15: [`STH_babel.12`](https://www.stnewhorizons.org/ai/events/STH_babel.12.md) <- **this event**

## Flags set by this event

`coalition_of_planets_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
