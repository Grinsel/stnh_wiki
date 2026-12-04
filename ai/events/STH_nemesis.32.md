# The Reman's Revenge

- **Type:** Event
- **ID:** `STH_nemesis.32`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.32](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** The Reman's Revenge (text key `STH_nemesis.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_thalaronDeath` ([image](https://www.stnewhorizons.org/pictures/thalaronDeath.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Confused, the Praetor calls for security to bring the group back to the Senate room, but it is too late, the entire Senate begin to decay from inside, and the Praetor himself topples to the ground and crumbles into dust.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (1)

1. What is the meaning of this...

## Option 1 of 1: What is the meaning of this...

Button text key: `STH_nemesis.31.a`

### Effects

- Trigger event [STH_nemesis.33](https://www.stnewhorizons.org/ai/events/STH_nemesis.33.md) after 2 days
- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official
    - Has Total Skill: fewer than 3
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - Has Total Skill: fewer than 3
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - Is Councilor Type: Head of Research
  - **Kill leader:**
    - Show Notification: **yes**

### Triggers events

- [`STH_nemesis.33`](https://www.stnewhorizons.org/ai/events/STH_nemesis.33.md)

## Triggered By (1)

Events that fire this event:

- [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.31.md) (`STH_nemesis.31`) - via option 1 "What is the meaning of this..."

## Triggers (1)

Events this event fires:

- [`STH_nemesis.33`](https://www.stnewhorizons.org/ai/events/STH_nemesis.33.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.31.md) (`STH_nemesis.31`)
- depth 7: [The Reman's Revenge](https://www.stnewhorizons.org/ai/events/STH_nemesis.32.md) (`STH_nemesis.32`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
