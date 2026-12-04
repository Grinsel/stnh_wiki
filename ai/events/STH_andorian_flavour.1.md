# Ushaan

- **Type:** Event
- **ID:** `STH_andorian_flavour.1`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.1)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Ushaan (text key `STH_andorian_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andorianKumari` ([image](https://www.stnewhorizons.org/pictures/andorianKumari.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

The long standing rivalry between \[officerA.GetName\] and \[officerB.GetName\] has finally escalated to the point of violence. While the origin of the feud is forgotten to both parties, the latest insult - to the \[Root.GetFleetName\] itself has left \[officerA.GetName\] no choice but to declare Ushaan.

\[officerB.GetName\]'s shuttle is expected within the week, while preparations for the duel are made on the flagship.

## Trigger Conditions

The event can only fire if:

- The leader exists
- **The leader:**
  - Is Stnh Commander: **yes**
  - **Not:** Has trait **Maimed**
- Is In Combat: **no**
- **The owner:**
  - Species class is **Humanoid**
  - **For any owned fleet where:**
    - The leader exists
    - **The leader:**
      - Is Stnh Commander: **yes**
      - **None of these:**
        - Is the same as ROOT -> The leader
        - Has trait **Maimed**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officerA"*
- **The owner:**
  - **Pick a random owned fleet:**
    - **Where:**
      - The leader exists
      - **The leader:**
        - Is Stnh Commander: **yes**
        - **Not:** Is the same as Target "officerA"
    - **The leader:**
      - Remember this as target *"officerB"*

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `STH_andorian_flavour.1.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [STH_andorian_flavour.2](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.2.md) after 5 days
    - **25:**
      - Trigger event [STH_andorian_flavour.3](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.3.md) after 5 days
    - **25:**
      - Trigger event [STH_andorian_flavour.4](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.4.md) after 5 days
    - **25:**
      - Trigger event [STH_andorian_flavour.5](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.5.md) after 5 days
  - **The owner:**
    - Trigger event [STH_andorian_flavour.0](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.0.md) after 3600 days (random delay up to 3600 days)

### Triggers events

- [`STH_andorian_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.0.md)
- [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.2.md) (`STH_andorian_flavour.2`)
- [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.3.md) (`STH_andorian_flavour.3`)
- [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.4.md) (`STH_andorian_flavour.4`)
- [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.5.md) (`STH_andorian_flavour.5`)

## Triggered By (1)

Events that fire this event:

- [`STH_andorian_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.0.md) - via its own effects (not a specific option)

## Triggers (5)

Events this event fires:

- [`STH_andorian_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.0.md) - from option 1
- [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.2.md) (`STH_andorian_flavour.2`) - from option 1
- [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.3.md) (`STH_andorian_flavour.3`) - from option 1
- [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.4.md) (`STH_andorian_flavour.4`) - from option 1
- [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.5.md) (`STH_andorian_flavour.5`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.1.md) (`STH_andorian_flavour.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.1.md) (`STH_andorian_flavour.1`) <- **this event**
- depth 1: [`STH_andorian_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.0.md)
- depth 1: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.2.md) (`STH_andorian_flavour.2`)
- depth 1: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.3.md) (`STH_andorian_flavour.3`)
- depth 1: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.4.md) (`STH_andorian_flavour.4`)
- depth 1: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.5.md) (`STH_andorian_flavour.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
