# STH_technology.5

- **Type:** Event
- **ID:** `STH_technology.5`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.5](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.5)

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

- Country flag *"klingon_empire"* is set OR Country type is **Great House**
- **None of the following:**
  - Country flag *"decision_tech_engineering_03603"* is set
  - Country flag *"decision_tech_engineering_03609"* is set
  - Country flag *"decision_tech_engineering_03606"* is set
  - Country flag *"decision_tech_engineering_03613"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has researched **The D5 Project**
  - **Not:** Country flag *"decision_tech_engineering_03603"* is set
- **Then do:**
  - Trigger event [STH_technology.1301](https://www.stnewhorizons.org/ai/events/STH_technology.1301.md) after 2 days
  - Set country flag *"decision_tech_engineering_03603"*
- **If the following is true:**
  - Has researched **Advanced Raider Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03609"* is set
- **Then do:**
  - Trigger event [STH_technology.1302](https://www.stnewhorizons.org/ai/events/STH_technology.1302.md) after 2 days
  - Set country flag *"decision_tech_engineering_03609"*
- **If the following is true:**
  - Has researched **Advanced Battlecruiser Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03606"* is set
- **Then do:**
  - Trigger event [STH_technology.1303](https://www.stnewhorizons.org/ai/events/STH_technology.1303.md) after 2 days
  - Set country flag *"decision_tech_engineering_03606"*
- **If the following is true:**
  - Has researched **Advanced Warship Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03613"* is set
- **Then do:**
  - Trigger event [STH_technology.1304](https://www.stnewhorizons.org/ai/events/STH_technology.1304.md) after 2 days
  - Set country flag *"decision_tech_engineering_03613"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_three_month_tech_check`

## Triggers (4)

Events this event fires:

- [Raptor Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1301.md) (`STH_technology.1301`) - from the event's own effects (not a specific option)
- [Raider Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1302.md) (`STH_technology.1302`) - from the event's own effects (not a specific option)
- [Battlecruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1303.md) (`STH_technology.1303`) - from the event's own effects (not a specific option)
- [Warship Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1304.md) (`STH_technology.1304`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_technology.5`](https://www.stnewhorizons.org/ai/events/STH_technology.5.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.5`](https://www.stnewhorizons.org/ai/events/STH_technology.5.md) <- **this event**
- depth 1: [Raptor Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1301.md) (`STH_technology.1301`)
- depth 1: [Raider Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1302.md) (`STH_technology.1302`)
- depth 1: [Battlecruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1303.md) (`STH_technology.1303`)
- depth 1: [Warship Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1304.md) (`STH_technology.1304`)

## Flags set by this event

`decision_tech_engineering_03603`, `decision_tech_engineering_03606`, `decision_tech_engineering_03609`, `decision_tech_engineering_03613`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
