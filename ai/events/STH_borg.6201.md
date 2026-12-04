# Borg presence detected on our ship

- **Type:** Event
- **ID:** `STH_borg.6201`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6201](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Borg presence detected on our ship (text key `STH_borg.6201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip2` ([image](https://www.stnewhorizons.org/pictures/assimilation2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The \[borg_invaded_ship.GetName\] is reporting that is has lost contact with its engineering section with temperatures reaching 39.1 degrees celsius, shortly after this report we lost contact with the ship. Sensor readings suggest that Borg drones were beamed on board the ship shortly before the destruction of their ship. The Borg will look to establish a collective onboard the ship and attempt to take control of the vessel. The crew will either look to initiate the self-destruct or the riskier approach which is to fight off the drones.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"the_borg_collective"* is set

## Options (2)

1. Initiate the self destruct sequence.
2. Prepare to defend the ship.

## Option 1 of 2: Initiate the self destruct sequence.

Button text key: `STH_borg.6201.a`

### Effects

- **Target "borg invaded ship":**
  - Destroy Ship: THIS
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_borg.6006](https://www.stnewhorizons.org/ai/events/STH_borg.6006.md) after 1 days

### Triggers events

- [Assimilation target destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.6006.md) (`STH_borg.6006`)

## Option 2 of 2: Prepare to defend the ship.

Button text key: `STH_borg.6201.b`

### Effects

- **Target "borg invaded ship":**
  - Apply modifier **"Ship under threat of assimilation"**
- **The source:**
  - Trigger event [STH_borg.6203](https://www.stnewhorizons.org/ai/events/STH_borg.6203.md) after 1 days
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **The source:**
        - Trigger event [STH_borg.6208](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md) after 5 days
      - **Modifier:**
        - `factor = 0.5`
        - Has Edict: Edict Anti Borg Assimilation
    - **30:**
      - **The source:**
        - Trigger event [STH_borg.6207](https://www.stnewhorizons.org/ai/events/STH_borg.6207.md) after 5 days
      - Trigger event [STH_borg.6206](https://www.stnewhorizons.org/ai/events/STH_borg.6206.md) after 5 days

### Triggers events

- [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6203.md) (`STH_borg.6203`)
- [Ship repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.6206.md) (`STH_borg.6206`)
- [Assimilation target lost](https://www.stnewhorizons.org/ai/events/STH_borg.6207.md) (`STH_borg.6207`)
- [`STH_borg.6208`](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md)

## Triggered By (1)

Events that fire this event:

- [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md) - via its own effects (not a specific option)

## Triggers (5)

Events this event fires:

- [Assimilation target destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.6006.md) (`STH_borg.6006`) - from option 1
- [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6203.md) (`STH_borg.6203`) - from option 2
- [Ship repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.6206.md) (`STH_borg.6206`) - from option 2
- [Assimilation target lost](https://www.stnewhorizons.org/ai/events/STH_borg.6207.md) (`STH_borg.6207`) - from option 2
- [`STH_borg.6208`](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md)
- depth 1: [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`) <- **this event**
- depth 2: [Assimilation target destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.6006.md) (`STH_borg.6006`)
- depth 2: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6203.md) (`STH_borg.6203`)
- depth 2: [Ship repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.6206.md) (`STH_borg.6206`)
- depth 2: [Assimilation target lost](https://www.stnewhorizons.org/ai/events/STH_borg.6207.md) (`STH_borg.6207`)
- depth 2: [`STH_borg.6208`](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md)
- depth 3: [Ship lost to the Borg Collective](https://www.stnewhorizons.org/ai/events/STH_borg.6205.md) (`STH_borg.6205`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
