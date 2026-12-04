# Flagship 3-Year Mission Year 1: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_4.431`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.431](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.431)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 1: Planet Survey (text key `STH_expedition.431.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theAndroid1` ([image](https://www.stnewhorizons.org/pictures/theAndroid1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

On closer inspection the planet holds many exciting new discoveries, new species that have not been seen on any planet within our borders. Our scientists could spend the next several years going through the new discoveries, but we must continue with the mission. \[sth_expedition_Leader_flag.GetName\] will gain a lot of experience from the brief time spent here.

## Description variant 2 of 3

The planet is teeming with exotic new animal species, but nothing of strategic value. It could be classed as an anthropologists dream. Our scientists have asked to spend the next couple of days cataloging the species they have seen from orbit. The experience will go a long way to furthering our understanding of the evolution of our homeworld. Despite our scientists wishing to spend longer here, it is time to move on.

## Description variant 3 of 3

Our scientists believe this to be a young world in the early stages of development demonstrating exceptional beauty and volatility, but little in terms of useful minerals or other salvageable resources. It has however provided useful experience for the ship and crew.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (3)

1. Time to move on.
2. Time to move on.
3. Time to move on.

## Option 1 of 3: Time to move on.

Button text key: `STH_expedition.431.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_flag_year_1"* is set

### Effects

- **Target "sth expedition hero Leader 1":**
  - +100 Add Experience

## Option 2 of 3: Time to move on.

Button text key: `STH_expedition.431.b`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_flag_year_2"* is set

### Effects

- **Target "sth expedition hero Leader 1":**
  - +300 Add Experience

## Option 3 of 3: Time to move on.

Button text key: `STH_expedition.431.c`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_flag_year_3"* is set

### Effects

- **Target "sth expedition hero Leader 1":**
  - +500 Add Experience
  - Gain trait: **Expertise: New Worlds**

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`) - via option 1 "Set a course.", option 2 "Let's investigate.", option 3 "We shall investigate."

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.431.md) (`STH_expedition_4.431`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
