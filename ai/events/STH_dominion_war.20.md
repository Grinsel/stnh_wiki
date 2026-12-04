# The Alpha Quadrant Stands Together

- **Type:** Event
- **ID:** `STH_dominion_war.20`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.20](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** The Alpha Quadrant Stands Together (text key `STH_dominion_war.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Description

The Dominion intends to remake the Alpha Quadrant by force. Our allies ask us to join their war before the Dominion can defeat each power in isolation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_dominion_coalition_checked"*
- **Target "quadrant invasion target":**
  - **Pick a random owned leader:**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 1000`
        - Is the ruler
      - **Modifier:**
        - `factor = 500`
        - Leader flag *"benjaminsisko"* is set
    - Remember this globally as target *"coalition_leader"*

## Options (3)

1. We will stand against the Dominion.
2. We cannot enter this war.
3. Our future lies with the Dominion.

## Option 1 of 3: We will stand against the Dominion.

Button text key: `STH_dominion_war.20.a`

### Effects

- **Response text:** Together, we may yet survive.
- Join War: Event Target:Quadrant Invasion Target

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x100)** if Country flag *"united_federation_of_planets"* is set
- **More likely (x100)** if Country flag *"klingon_empire"* is set
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

## Option 2 of 3: We cannot enter this war.

Button text key: `STH_dominion_war.20.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Option 3 of 3: Our future lies with the Dominion.

Button text key: `STH_dominion_war.20.c`

### Shows if

The option is only shown if:

- Target "the dominion" exists
- **Opinion:**
  - Who: Event Target:The Dominion
  - Value: more than 100

### Effects

- Join War: Event Target:The Dominion

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md)
- depth 1: [`STH_dominion_war.10`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.10.md)
- depth 1: [`STH_dominion_war.11`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.11.md)
- depth 1: [`STH_dominion_war.12`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.12.md)
- depth 1: [The Alpha Quadrant Stands Together](https://www.stnewhorizons.org/ai/events/STH_dominion_war.20.md) (`STH_dominion_war.20`) <- **this event**
- depth 1: [In the Pale Moonlight](https://www.stnewhorizons.org/ai/events/STH_dominion_war.30.md) (`STH_dominion_war.30`)
- depth 2: [The Dominion Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_war.13.md) (`STH_dominion_war.13`)

## Flags set by this event

`sth_dominion_coalition_checked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
