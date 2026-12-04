# STH_technology.4

- **Type:** Event
- **ID:** `STH_technology.4`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.4](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.4)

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

- Is Romulan Tech Empire: **yes**
- Country flag *"decision_tech_engineering_03657"* is set OR Country flag *"decision_tech_engineering_03656"* is set OR Country flag *"decision_tech_engineering_03658"* is set OR Country flag *"decision_tech_engineering_03662"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has researched **Advanced Interceptor Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03657"* is set
- **Then do:**
  - Trigger event [STH_technology.1401](https://www.stnewhorizons.org/ai/events/STH_technology.1401.md) after 2 days
  - Set country flag *"decision_tech_engineering_03657"*
- **If the following is true:**
  - Has researched **Advanced Warbird Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03656"* is set
- **Then do:**
  - Trigger event [STH_technology.1402](https://www.stnewhorizons.org/ai/events/STH_technology.1402.md) after 2 days
  - Set country flag *"decision_tech_engineering_03656"*
- **If the following is true:**
  - Has researched **Advanced Starbird Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03658"* is set
- **Then do:**
  - Trigger event [STH_technology.1403](https://www.stnewhorizons.org/ai/events/STH_technology.1403.md) after 2 days
  - Set country flag *"decision_tech_engineering_03658"*
- **If the following is true:**
  - Has researched **The D'Deridex Project**
  - **Not:** Country flag *"decision_tech_engineering_03662"* is set
- **Then do:**
  - Trigger event [STH_technology.1403](https://www.stnewhorizons.org/ai/events/STH_technology.1403.md) after 2 days
  - Set country flag *"decision_tech_engineering_03662"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_three_month_tech_check`

## Triggers (3)

Events this event fires:

- [Interceptor Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1401.md) (`STH_technology.1401`) - from the event's own effects (not a specific option)
- [Warbird Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1402.md) (`STH_technology.1402`) - from the event's own effects (not a specific option)
- [Starbird Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1403.md) (`STH_technology.1403`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_technology.4`](https://www.stnewhorizons.org/ai/events/STH_technology.4.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.4`](https://www.stnewhorizons.org/ai/events/STH_technology.4.md) <- **this event**
- depth 1: [Interceptor Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1401.md) (`STH_technology.1401`)
- depth 1: [Warbird Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1402.md) (`STH_technology.1402`)
- depth 1: [Starbird Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1403.md) (`STH_technology.1403`)

## Flags set by this event

`decision_tech_engineering_03656`, `decision_tech_engineering_03657`, `decision_tech_engineering_03658`, `decision_tech_engineering_03662`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
