# Critical damage sustained

- **Type:** Event
- **ID:** `STH_resolute.14`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.14](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.14)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Critical damage sustained (text key `STH_resolute.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_centaur_class_damaged` ([image](https://www.stnewhorizons.org/pictures/centaur_class_damaged.webp))
- **Source file:** `STH_resolute_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"resolute_ship"*
- **The owner:**
  - Set country flag *"resolute_event_complete"*

## Options (2)

1. Send for Repair.
2. Send for Refit.

## Option 1 of 2: Send for Repair.

Button text key: `STH_resolute.14.a`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"legend_resolute"* is set

### Effects

- **The leader:**
  - -100 Add Experience
  - Gain trait: **Stressed**
- **The owner:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship class is **Science Ship**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10000`
        - **Not:** The leader exists
    - **The fleet:**
      - Assign leader: Target "resolute science leader exiled"
- +0.85 Reduce Hp Percent

## Option 2 of 2: Send for Refit.

Button text key: `STH_resolute.14.b`

### Shows if

The option is only shown if:

- Ship flag *"legend_resolute"* is set

### Effects

- **The owner:**
  - Add Research Option: Galaxy Project Design Principles
  - **Add Tech Progress:**
    - Tech: Galaxy Project Design Principles
    - +0.99 Progress
- **The leader:**
  - -100 Add Experience
  - Gain trait: **Stressed**
- +0.95 Reduce Hp Percent
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Unassign leader
- Delete Ship: This
- **The owner:**
  - Trigger event [STH_shipyards.530](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) after 30 days

### Triggers events

- [USS Resolute Refit Complete](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) (`STH_shipyards.530`)

## Triggered By (1)

Events that fire this event:

- [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`) - via option 1 "Take the risk.", option 2 "Take the risk."

## Triggers (1)

Events this event fires:

- [USS Resolute Refit Complete](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) (`STH_shipyards.530`) - from option 2

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`)
- depth 1: [Ship and Crew Lost](https://www.stnewhorizons.org/ai/events/STH_resolute.11.md) (`STH_resolute.11`)
- depth 1: [Ship and Crew Safe](https://www.stnewhorizons.org/ai/events/STH_resolute.12.md) (`STH_resolute.12`)
- depth 1: [Minor damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) (`STH_resolute.13`)
- depth 1: [Critical damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) (`STH_resolute.14`) <- **this event**
- depth 1: [Ship destroyed](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) (`STH_resolute.15`)
- depth 2: [USS Resolute Refit Complete](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) (`STH_shipyards.530`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.8.md) (`STH_resolute.8`)
- depth 4: [Scientist has een Rescued Successfully](https://www.stnewhorizons.org/ai/events/STH_resolute.7.md) (`STH_resolute.7`)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.9.md) (`STH_resolute.9`)

## Flags set by this event

`resolute_event_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
