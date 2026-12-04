# Warp Theory Breakthrough

- **Type:** Event
- **ID:** `STH_resolute.2`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.2](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Warp Theory Breakthrough (text key `STH_resolute.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `utopia_planitia_room` ([image](https://www.stnewhorizons.org/pictures/utopia_planitia_room.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

Greetings, I am \[resolute_science_leader.GetName\] and I bring you exciting news from the scientific community, I have been working on a means of improving the yield from our Dilithium crystals to provide higher warp speeds and more efficient travel across our space.

Working with \[resolute_admiral_leader.GetName\] we believe that whilst it is still early days, a test of this theory is the best way of moving the project forward... I know you may say we are getting ahead of ourselves, but the science is sound and the risk will be worth it...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - **None of these:**
      - Leader flag *"androidData"* is set
      - Leader flag *"deannatroi"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"leahbrahms"* is set
    - **Modifier:**
      - `factor = 100`
      - Is idle/unassigned
    - **Modifier:**
      - `factor = 10`
      - Is Councilor: **no**
  - Remember this globally as target *"resolute_science_leader"*
  - Set leader flag *"resolute_science_leader"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"solano_leader"* is set
    - **Modifier:**
      - `factor = 100`
      - Is idle/unassigned
    - **Modifier:**
      - `factor = 10`
      - Is Councilor: **no**
  - Remember this globally as target *"resolute_admiral_leader"*
  - Set leader flag *"resolute_admiral_leader"*

## Options (3)

1. The cost is worth the risk.
2. More time is required to reduce the costs.
3. It is too costly \[resolute_science_leader.GetName\]!

## Option 1 of 3: The cost is worth the risk.

Button text key: `STH_resolute.2.a`

### Requires

The option can only be picked if:

- Has Dilithium: Amount: at least 1500

### Effects

- Gain Dilithium -1500
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_resolute.3](https://www.stnewhorizons.org/ai/events/STH_resolute.3.md) after 10 days
    - **60:**
      - Trigger event [STH_resolute.4](https://www.stnewhorizons.org/ai/events/STH_resolute.4.md) after 10 days

### Triggers events

- [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.3.md) (`STH_resolute.3`)
- [Failed to make a breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.4.md) (`STH_resolute.4`)

## Option 2 of 3: More time is required to reduce the costs.

Button text key: `STH_resolute.2.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_resolute.5](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) after 10 days

### Triggers events

- [Scientist has gone missing](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) (`STH_resolute.5`)

## Option 3 of 3: It is too costly \[resolute_science_leader.GetName\]!

Button text key: `STH_resolute.2.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_resolute.5](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) after 10 days

### Triggers events

- [Scientist has gone missing](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) (`STH_resolute.5`)

## Triggered By (1)

Events that fire this event:

- [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.3.md) (`STH_resolute.3`) - from option 1
- [Failed to make a breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.4.md) (`STH_resolute.4`) - from option 1
- [Scientist has gone missing](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) (`STH_resolute.5`) - from option 2, option 3

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md)
- depth 1: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) (`STH_resolute.2`) <- **this event**
- depth 2: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.3.md) (`STH_resolute.3`)
- depth 2: [Failed to make a breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.4.md) (`STH_resolute.4`)
- depth 2: [Scientist has gone missing](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) (`STH_resolute.5`)

## Flags set by this event

`resolute_admiral_leader`, `resolute_science_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
