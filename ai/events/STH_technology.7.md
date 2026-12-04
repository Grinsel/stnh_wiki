# STH_technology.7

- **Type:** Event
- **ID:** `STH_technology.7`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.7](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- Unique Ships Graphical Culture: **no**
- **None of the following:**
  - Country flag *"decision_tech_ship_program"* is set
  - Country flag *"decision_tech_engineering_next_level_548"* is set
  - Country flag *"decision_tech_engineering_next_level_549"* is set
  - Country flag *"decision_tech_engineering_next_level_718"* is set
  - Country flag *"decision_tech_engineering_next_level_719"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has researched **Starship Class Specialisation Program**
  - **Not:** Country flag *"decision_tech_ship_program"* is set
- **Then do:**
  - Trigger event [STH_technology.1020](https://www.stnewhorizons.org/ai/events/STH_technology.1020.md) after 2 days
  - Set country flag *"decision_tech_ship_program"*
- **If the following is true:**
  - Has researched **Next-Level Cruiser Prototype**
  - **Not:** Country flag *"decision_tech_engineering_next_level_548"* is set
- **Then do:**
  - Trigger event [STH_technology.1101](https://www.stnewhorizons.org/ai/events/STH_technology.1101.md) after 2 days
  - Set country flag *"decision_tech_engineering_next_level_548"*
- **If the following is true:**
  - Has researched **Next-Level Battlecruiser Prototype**
  - **Not:** Country flag *"decision_tech_engineering_next_level_549"* is set
- **Then do:**
  - Trigger event [STH_technology.1102](https://www.stnewhorizons.org/ai/events/STH_technology.1102.md) after 2 days
  - Set country flag *"decision_tech_engineering_next_level_549"*
- **If the following is true:**
  - Has researched **Next-Level Battleship Prototype**
  - **Not:** Country flag *"decision_tech_engineering_next_level_718"* is set
- **Then do:**
  - Trigger event [STH_technology.1103](https://www.stnewhorizons.org/ai/events/STH_technology.1103.md) after 2 days
  - Set country flag *"decision_tech_engineering_next_level_718"*
- **If the following is true:**
  - Has researched **Next-Level Heavy Raider Prototype**
  - **Not:** Country flag *"decision_tech_engineering_next_level_719"* is set
- **Then do:**
  - Trigger event [STH_technology.1104](https://www.stnewhorizons.org/ai/events/STH_technology.1104.md) after 2 days
  - Set country flag *"decision_tech_engineering_next_level_719"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_three_month_tech_check`

## Triggers (5)

Events this event fires:

- [Starship Design Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1020.md) (`STH_technology.1020`) - from the event's own effects (not a specific option)
- [Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1101.md) (`STH_technology.1101`) - from the event's own effects (not a specific option)
- [Battlecruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1102.md) (`STH_technology.1102`) - from the event's own effects (not a specific option)
- [Battleship Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1103.md) (`STH_technology.1103`) - from the event's own effects (not a specific option)
- [Heavy Raider Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1104.md) (`STH_technology.1104`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_technology.7`](https://www.stnewhorizons.org/ai/events/STH_technology.7.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.7`](https://www.stnewhorizons.org/ai/events/STH_technology.7.md) <- **this event**
- depth 1: [Starship Design Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1020.md) (`STH_technology.1020`)
- depth 1: [Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1101.md) (`STH_technology.1101`)
- depth 1: [Battlecruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1102.md) (`STH_technology.1102`)
- depth 1: [Battleship Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1103.md) (`STH_technology.1103`)
- depth 1: [Heavy Raider Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1104.md) (`STH_technology.1104`)

## Flags set by this event

`decision_tech_engineering_next_level_548`, `decision_tech_engineering_next_level_549`, `decision_tech_engineering_next_level_718`, `decision_tech_engineering_next_level_719`, `decision_tech_ship_program`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
