# Three Year Mission 1: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_1.9`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.9](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Planet Survey (text key `STH_expedition.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theAndroid1` ([image](https://www.stnewhorizons.org/pictures/theAndroid1.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

On closer inspection the planet holds many exciting new discoveries including new species that have not been seen on any planet within our borders.

Our scientists could spend the next several years going through the new discoveries, but scans will have to do as we must continue with the mission.

\[sth_expedition_leader_1.GetName\] has gained a lot of experience from the brief time spent here.

## Description variant 2 of 3

The planet is teeming with exotic new animal species, but nothing of strategic value. It could be classed as an anthropologists dream.

Our scientists have asked to spend the next couple of days cataloging the species they have seen from orbit. The knowledge gained here will go a long way to furthering our understanding of the evolution of our own planet.

## Description variant 3 of 3

Our scientists believe this to be a young world in the early stages of development demonstrating exceptional beauty and volatility, but little in terms of useful minerals or other salvageable resources. It has however provided useful experience for the ship and crew.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_1"* is set
  - Remember this as target *"sth_expedition_leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_1"* is set
  - Remember this as target *"sth_expedition_ship_1"*

## Options (1)

1. Time to move on.

## Option 1 of 1: Time to move on.

Button text key: `STH_expedition.9.a`

### Effects

- **Randomly choose one of:**
  - **33:**
    - **Target "sth expedition leader 1":**
      - +100 Add Experience
  - **33:**
    - **Target "sth expedition leader 1":**
      - +150 Add Experience
  - **33:**
    - **Target "sth expedition leader 1":**
      - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md) (`STH_expedition_1.8`) - via option 1 "Begin the survey."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md) (`STH_expedition_1.8`)
- depth 2: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.9.md) (`STH_expedition_1.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
