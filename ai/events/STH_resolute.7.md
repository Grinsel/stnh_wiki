# Scientist has een Rescued Successfully

- **Type:** Event
- **ID:** `STH_resolute.7`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.7](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Scientist has een Rescued Successfully (text key `STH_resolute.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_centaur_class` ([image](https://www.stnewhorizons.org/pictures/centaur_class.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

We are receiving a hail from \[resolute_rescue_ship.GetName\], they have successfully rescued \[resolute_science_leader.GetName\] and whilst it is clear that other forces in the area were attempting to reach them before we could get there, the quick thinking and timely actions by the crew meant that the scientist is safely back in Federation space.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "resolute science leader exiled":**
  - Remember this globally as target *"resolute_science_leader"*

## Options (1)

1. Good work.

## Option 1 of 1: Good work.

Button text key: `STH_resolute.7.a`

### Effects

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
  - ***Behind the scenes:***
    - **If the following is true:**
      - **For any owned ship where:**
        - Ship flag *"resolute_rescue_ship"* is set
        - Ship flag *"legend_resolute"* is set
    - **Then do:**
      - Trigger event [STH_resolute.8](https://www.stnewhorizons.org/ai/events/STH_resolute.8.md) after 5 days
    - **If the following is true:**
      - **For any owned ship where:**
        - Ship flag *"resolute_rescue_ship"* is set
        - **Not:** Ship flag *"legend_resolute"* is set
    - **Then do:**
      - Trigger event [STH_resolute.9](https://www.stnewhorizons.org/ai/events/STH_resolute.9.md) after 5 days

### Triggers events

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.8.md) (`STH_resolute.8`)
- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.9.md) (`STH_resolute.9`)

## Triggers (2)

Events this event fires:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.8.md) (`STH_resolute.8`) - from option 1
- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.9.md) (`STH_resolute.9`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`)
- depth 1: [Ship and Crew Lost](https://www.stnewhorizons.org/ai/events/STH_resolute.11.md) (`STH_resolute.11`)
- depth 1: [Ship and Crew Safe](https://www.stnewhorizons.org/ai/events/STH_resolute.12.md) (`STH_resolute.12`)
- depth 1: [Minor damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) (`STH_resolute.13`)
- depth 1: [Critical damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) (`STH_resolute.14`)
- depth 1: [Ship destroyed](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) (`STH_resolute.15`)
- depth 2: [USS Resolute Refit Complete](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) (`STH_shipyards.530`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.8.md) (`STH_resolute.8`)
- depth 4: [Scientist has een Rescued Successfully](https://www.stnewhorizons.org/ai/events/STH_resolute.7.md) (`STH_resolute.7`) <- **this event**
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.9.md) (`STH_resolute.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
