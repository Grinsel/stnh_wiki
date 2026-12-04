# Three Year Mission 2: Mission from Lead Scientists

- **Type:** Event
- **ID:** `STH_expedition_2.49`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.49](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.49)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Mission from Lead Scientists (text key `STH_expedition.49.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alienProbe` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetRulerTitle\] \[Root.GetRulerName\], we have an excellent opportunity to provide our scientists back on \[Root.Owner.Capital.GetName\] with some research samples from a nearby nebula. Please divert course to take these samples from the nebula.

## Description variant 2 of 2

\[sth_expedition_leader_2.GetName\] one of our leading Generals has contacted us asking for us to complete an assignment for them. A long lost military probe has been detected close by and we have been tasked to recover it.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_2"* is set
  - Remember this as target *"sth_expedition_leader_2"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_2"* is set
  - Remember this as target *"sth_expedition_ship_2"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_2"* is set
  - Remember this as target *"sth_expedition_fleet_2"*

## Options (1)

1. Begin mission.

## Option 1 of 1: Begin mission.

Button text key: `STH_expedition.49.a`

### Effects

- **Target "sth expedition leader 2":**
  - **Randomly choose one of:**
    - **33:**
      - +350 Add Experience
    - **33:**
      - +700 Add Experience
    - **33:**
      - +1000 Add Experience

## Triggered By (2)

Events that fire this event:

- [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md) - via its own effects (not a specific option)
- [`STH_expedition_2.32`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.32.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md)
- depth 5: [Three Year Mission 2: Mission from Lead Scientists](https://www.stnewhorizons.org/ai/events/STH_expedition_2.49.md) (`STH_expedition_2.49`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
