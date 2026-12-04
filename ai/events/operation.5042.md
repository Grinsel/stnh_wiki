# Operatives Cut Ties

- **Type:** Event
- **ID:** `operation.5042`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5042](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5042)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Operatives Cut Ties (text key `operation.5042.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom.target.capital_scope`
- **Picture:** `GFX_evt_spymaster` ([image](https://www.stnewhorizons.org/pictures/spymaster.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Spymaster \[fromfrom.spynetwork.leader.GetName\] regretfully reports a breakdown in our \[fromfrom.target.GetName\] Spy Network.

When a group of thieves amongst our operatives was called to account, their response was to flee - scattering to parts of \[fromfrom.target.GetAdj\] space that even we struggle to monitor. \[fromfrom.spynetwork.leader.GetName\] is no longer able to track them down - at least not without drawing undue attention.

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Espionage Operation Progress Locked: **no**

## Options (1)

1. Curses!

## Option 1 of 1: Curses!

Button text key: `CURSES`

### Effects

- **The source's source -> Spynetwork:**
  - -5 Add Spy Network Level
  - Apply modifier **"Enterprising Operatives Cut Ties"** for 720 days

## Triggered By (1)

Events that fire this event:

- [Drain on Resources](https://www.stnewhorizons.org/ai/events/operation.5040.md) (`operation.5040`) - via option 1 "This cannot be tolerated. Issue reprimands."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Drain on Resources](https://www.stnewhorizons.org/ai/events/operation.5040.md) (`operation.5040`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Drain on Resources](https://www.stnewhorizons.org/ai/events/operation.5040.md) (`operation.5040`)
- depth 1: [Operatives Toe the Line](https://www.stnewhorizons.org/ai/events/operation.5041.md) (`operation.5041`)
- depth 1: [Operatives Cut Ties](https://www.stnewhorizons.org/ai/events/operation.5042.md) (`operation.5042`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
