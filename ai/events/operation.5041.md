# Operatives Toe the Line

- **Type:** Event
- **ID:** `operation.5041`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5041](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5041)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Operatives Toe the Line (text key `operation.5041.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom.target.capital_scope`
- **Picture:** `GFX_evt_spy_network` ([image](https://www.stnewhorizons.org/pictures/spy_network.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Our operatives in the \[fromfrom.target.GetName\] are no longer skimming resources from our Spy Network allocation. Firm reminders of just where their loyalties lie have reinvigorated the operatives' sense of dedication; they will turn their resourceful talents wholly to our cause.

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Espionage Operation Progress Locked: **no**

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

### Effects

- **The source's source -> Spynetwork:**
  - +2 Add Spy Network Level

## Triggered By (1)

Events that fire this event:

- [Drain on Resources](https://www.stnewhorizons.org/ai/events/operation.5040.md) (`operation.5040`) - via option 1 "This cannot be tolerated. Issue reprimands."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Drain on Resources](https://www.stnewhorizons.org/ai/events/operation.5040.md) (`operation.5040`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Drain on Resources](https://www.stnewhorizons.org/ai/events/operation.5040.md) (`operation.5040`)
- depth 1: [Operatives Toe the Line](https://www.stnewhorizons.org/ai/events/operation.5041.md) (`operation.5041`) <- **this event**
- depth 1: [Operatives Cut Ties](https://www.stnewhorizons.org/ai/events/operation.5042.md) (`operation.5042`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
