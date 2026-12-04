# Vessel under attack!

- **Type:** Event
- **ID:** `STH_tribbles.8`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.8](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.8)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** Vessel under attack! (text key `STH_tribbles.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_tribbleShip` ([image](https://www.stnewhorizons.org/pictures/shipTribbles.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Just as the situation could not get worse for \[leader_tribble.GetName\] and the crew of \[tribble_ship.GetName\] scans picked up an inbound raiding party from a gang of mercenaries looking for an easy target. With main weapons at reduced power and shields offline due to 'Tribbles in the wiring' the odds of defending the ship are severely impacted.

\[leader_tribble.GetName\] calls for an emergency meeting, one crazy suggestion that just might work is attaching explosives to the dead Tribbles and firing them at the incoming ships, effectively creating a barrage of Tribble Missles.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"tribble_missles"* is set

## Description variant 2 of 2

Just as the situation could not get worse for \[leader_tribble.GetName\] and the crew of \[tribble_ship.GetName\] scans picked up an inbound raiding party from a gang of mercenaries looking for an easy target. With main weapons at reduced power and shields offline due to 'Tribbles in the wiring' the odds of defending the ship are severely impacted

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Country flag *"tribble_missles"* is set

## Trigger Conditions

The event can only fire if:

- Has active modifier **Tribbles on the ship**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Remember this as target *"leader_tribble"*
- **Randomly choose one of:**
  - **30:**
  - **10:**
    - **Modifier:**
      - `factor = 5`
      - The leader exists
      - **The leader:**
        - **Any one of:**
          - Is Hero: **yes**
          - Has Total Skill: at least 4
    - **The owner:**
      - Set country flag *"tribble_missles"* (10 days)
- +0.25 Reduce Hp Percent
- Remember this as target *"tribble_ship"*

## Options (2)

1. Fire Tribble Missiles.
2. Battle Stations.

## Option 1 of 2: Fire Tribble Missiles.

Button text key: `STH_tribbles.8.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"tribble_missles"* is set

### Effects

- **Set Timed Ship Flag:**
  - Flag: Tribble Missles Fired
  - `days = 5`
- Trigger event [STH_tribbles.8](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) after 1 days

### Triggers events

- [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`)

### Flags set

`tribble_missles_fired`

## Option 2 of 2: Battle Stations.

Button text key: `STH_tribbles.8.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - `add = 10`
        - The leader exists
        - **The leader:**
          - Is Hero: **yes**
      - Trigger event [STH_tribbles.9](https://www.stnewhorizons.org/ai/events/STH_tribbles.9.md) after 1 days
    - **30:**
      - Trigger event [STH_tribbles.10](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) after 1 days

### Triggers events

- [Victory!](https://www.stnewhorizons.org/ai/events/STH_tribbles.9.md) (`STH_tribbles.9`)
- [Ship destroyed!](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) (`STH_tribbles.10`)

## Triggered By (2)

Events that fire this event:

- [Tribbles on the loose!](https://www.stnewhorizons.org/ai/events/STH_tribbles.7.md) (`STH_tribbles.7`) - via option 1 "Actively remove the Tribbles."
- [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`) - via option 1 "Fire Tribble Missiles."

## Triggers (3)

Events this event fires:

- [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`) - from option 1
- [Victory!](https://www.stnewhorizons.org/ai/events/STH_tribbles.9.md) (`STH_tribbles.9`) - from option 2
- [Ship destroyed!](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) (`STH_tribbles.10`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_tribbles.30`](https://www.stnewhorizons.org/ai/events/STH_tribbles.30.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tribbles.30`](https://www.stnewhorizons.org/ai/events/STH_tribbles.30.md)
- depth 1: [Tribbles on the loose!](https://www.stnewhorizons.org/ai/events/STH_tribbles.7.md) (`STH_tribbles.7`)
- depth 2: [Ship destroyed!](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) (`STH_tribbles.10`)
- depth 2: [Ship damaged](https://www.stnewhorizons.org/ai/events/STH_tribbles.11.md) (`STH_tribbles.11`)
- depth 2: [A Tribble free zone](https://www.stnewhorizons.org/ai/events/STH_tribbles.12.md) (`STH_tribbles.12`)
- depth 2: [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`) <- **this event**
- depth 3: [Victory!](https://www.stnewhorizons.org/ai/events/STH_tribbles.9.md) (`STH_tribbles.9`)

## Flags set by this event

`tribble_missles`, `tribble_missles_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
