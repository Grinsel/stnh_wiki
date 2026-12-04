# Scientist rescued, hostiles in pursuit!

- **Type:** Event
- **ID:** `STH_resolute.10`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.10](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Scientist rescued, hostiles in pursuit! (text key `STH_resolute.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

Report coming in from \[resolute_rescue_ship_leader.GetName\], they have managed to retrieve \[resolute_science_leader.GetName\], but not without alerting the attention of hostile forces in the region.

The \[resolute_rescue_ship.GetName\] could only escape the attack, but has sustained damage to its weapons and defensive systems.

With little option remaining \[resolute_science_leader.GetName\], suggests using the untested Dilithium crystals to propel the ship to safety.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "resolute science leader exiled":**
  - Remember this globally as target *"resolute_science_leader"*
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Remember this globally as target *"resolute_rescue_ship_leader"*

## Options (3)

1. Take the risk.
2. Take the risk.
3. It is too risky.

## Option 1 of 3: Take the risk.

Button text key: `STH_resolute.10.a`

### Shows if

The option is only shown if:

- Ship flag *"legend_resolute"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **65:**
      - Trigger event [STH_resolute.14](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) after 1 days
    - **30:**
      - Trigger event [STH_resolute.13](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) after 1 days
    - **5:**
      - Trigger event [STH_resolute.15](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) after 1 days

### Triggers events

- [Minor damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) (`STH_resolute.13`)
- [Critical damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) (`STH_resolute.14`)
- [Ship destroyed](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) (`STH_resolute.15`)

## Option 2 of 3: Take the risk.

Button text key: `STH_resolute.10.a`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"legend_resolute"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - Trigger event [STH_resolute.14](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) after 1 days
    - **33:**
      - Trigger event [STH_resolute.13](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) after 1 days
    - **33:**
      - Trigger event [STH_resolute.15](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) after 1 days

### Triggers events

- [Minor damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) (`STH_resolute.13`)
- [Critical damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) (`STH_resolute.14`)
- [Ship destroyed](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) (`STH_resolute.15`)

## Option 3 of 3: It is too risky.

Button text key: `STH_resolute.10.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_resolute.11](https://www.stnewhorizons.org/ai/events/STH_resolute.11.md)
    - **20:**
      - Trigger event [STH_resolute.12](https://www.stnewhorizons.org/ai/events/STH_resolute.12.md)

### Triggers events

- [Ship and Crew Lost](https://www.stnewhorizons.org/ai/events/STH_resolute.11.md) (`STH_resolute.11`)
- [Ship and Crew Safe](https://www.stnewhorizons.org/ai/events/STH_resolute.12.md) (`STH_resolute.12`)

## Triggers (5)

Events this event fires:

- [Ship and Crew Lost](https://www.stnewhorizons.org/ai/events/STH_resolute.11.md) (`STH_resolute.11`) - from option 3
- [Ship and Crew Safe](https://www.stnewhorizons.org/ai/events/STH_resolute.12.md) (`STH_resolute.12`) - from option 3
- [Minor damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) (`STH_resolute.13`) - from option 1, option 2
- [Critical damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) (`STH_resolute.14`) - from option 1, option 2
- [Ship destroyed](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) (`STH_resolute.15`) - from option 1, option 2

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`) <- **this event**
- depth 1: [Ship and Crew Lost](https://www.stnewhorizons.org/ai/events/STH_resolute.11.md) (`STH_resolute.11`)
- depth 1: [Ship and Crew Safe](https://www.stnewhorizons.org/ai/events/STH_resolute.12.md) (`STH_resolute.12`)
- depth 1: [Minor damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) (`STH_resolute.13`)
- depth 1: [Critical damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) (`STH_resolute.14`)
- depth 1: [Ship destroyed](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) (`STH_resolute.15`)
- depth 2: [USS Resolute Refit Complete](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) (`STH_shipyards.530`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.8.md) (`STH_resolute.8`)
- depth 4: [Scientist has een Rescued Successfully](https://www.stnewhorizons.org/ai/events/STH_resolute.7.md) (`STH_resolute.7`)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.9.md) (`STH_resolute.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
