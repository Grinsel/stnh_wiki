# Starship Design Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1020`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1020](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Starship Design Breakthrough (text key `STH_technology.1020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced starship designs. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (5)

1. Can you provide more information?
2. Advanced Tactical Variants
3. Advanced Engineering Variants
4. Advanced Support Variants
5. Ask again in six months.

## Option 1 of 5: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in starship construction techniques, we must decide between three design philosophies. Tactical Variants: These ships are outfitted with additional tactical slots to best outperform our enemies in offensive abilities. Engineering Variants: Additional engineering stations and modules on our ships allow us to outfit our ships with extra armor and hull plating as well as shield generators, thus improving our chances of survival in a fight. Support Variants: Ships of this specialisation are designed with scientific countermeasures and evasion in mind.

## Option 2 of 5: Advanced Tactical Variants

Button text key: `STH_technology.1020.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Tactical Starship Construction Program

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 5: Advanced Engineering Variants

Button text key: `STH_technology.1020.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Engineering Starship Construction Program

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 4 of 5: Advanced Support Variants

Button text key: `STH_technology.1020.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Support Starship Construction Program

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x100)** if Uses Cloaks:

## Option 5 of 5: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1020](https://www.stnewhorizons.org/ai/events/STH_technology.1020.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Starship Design Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1020.md) (`STH_technology.1020`)

## Triggered By (2)

Events that fire this event:

- [`STH_technology.7`](https://www.stnewhorizons.org/ai/events/STH_technology.7.md) - via its own effects (not a specific option)
- [Starship Design Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1020.md) (`STH_technology.1020`) - via option 5 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Starship Design Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1020.md) (`STH_technology.1020`) - from option 5

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_technology.7`](https://www.stnewhorizons.org/ai/events/STH_technology.7.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.7`](https://www.stnewhorizons.org/ai/events/STH_technology.7.md)
- depth 1: [Starship Design Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1020.md) (`STH_technology.1020`) <- **this event**
- depth 1: [Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1101.md) (`STH_technology.1101`)
- depth 1: [Battlecruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1102.md) (`STH_technology.1102`)
- depth 1: [Battleship Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1103.md) (`STH_technology.1103`)
- depth 1: [Heavy Raider Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1104.md) (`STH_technology.1104`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
