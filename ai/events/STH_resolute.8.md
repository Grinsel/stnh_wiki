# Incoming Message

- **Type:** Event
- **ID:** `STH_resolute.8`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.8](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Incoming Message (text key `STH_resolute.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_centaur_class` ([image](https://www.stnewhorizons.org/pictures/centaur_class.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

I apologize for the rashness of my actions, but I felt the time was of the essence and am willing to take whatever consequences you deem appropriate.

My research has proven partially successful and I believe that with further testing it may provide benefit for all vessels in our fleet, but for now, I would like to propose a refit for the U.S.S Resolute and an update to their warp engines to test my theory in greater depth.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"resolute_science_leader"* is set
  - Remember this as target *"resolute_science_leader"*
- Set country flag *"resolute_event_complete"*

## Options (1)

1. Approved.

## Option 1 of 1: Approved.

Button text key: `STH_resolute.8.a`

### Effects

- **The owner:**
  - Add Research Option: Galaxy Project Design Principles
  - **Add Tech Progress:**
    - Tech: Galaxy Project Design Principles
    - +0.99 Progress
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"legend_resolute"* is set
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Unassign leader
  - Delete Ship: This
- Trigger event [STH_shipyards.530](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) after 30 days

### Triggers events

- [USS Resolute Refit Complete](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) (`STH_shipyards.530`)

## Triggered By (1)

Events that fire this event:

- [Scientist has een Rescued Successfully](https://www.stnewhorizons.org/ai/events/STH_resolute.7.md) (`STH_resolute.7`) - via option 1 "Good work."

## Triggers (1)

Events this event fires:

- [USS Resolute Refit Complete](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) (`STH_shipyards.530`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`)
- depth 1: [Ship and Crew Lost](https://www.stnewhorizons.org/ai/events/STH_resolute.11.md) (`STH_resolute.11`)
- depth 1: [Ship and Crew Safe](https://www.stnewhorizons.org/ai/events/STH_resolute.12.md) (`STH_resolute.12`)
- depth 1: [Minor damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) (`STH_resolute.13`)
- depth 1: [Critical damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) (`STH_resolute.14`)
- depth 1: [Ship destroyed](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) (`STH_resolute.15`)
- depth 2: [USS Resolute Refit Complete](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) (`STH_shipyards.530`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.8.md) (`STH_resolute.8`) <- **this event**
- depth 4: [Scientist has een Rescued Successfully](https://www.stnewhorizons.org/ai/events/STH_resolute.7.md) (`STH_resolute.7`)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.9.md) (`STH_resolute.9`)

## Flags set by this event

`resolute_event_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
