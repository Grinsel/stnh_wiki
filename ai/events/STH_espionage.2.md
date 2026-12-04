# STH_espionage.2

- **Type:** Event
- **ID:** `STH_espionage.2`
- **Listed in:** [Events > STH_espionage](groups/sth-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.2](https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_espionage.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **The source -> Target:**
  - Is Stnh Primative: **yes**
- **Not:** Country flag *"first_preftl_spynetwork"* is set
- **The source -> Target:**
  - **Not:** Has origin **Fear of the Dark**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has Espionage Mechanics: **yes**
  - **Not:** Has policy: *"fed_section_31_policy"*
- **Then do:**
  - Trigger event [STH_espionage.10](STH_espionage.10.md) after 5 days
- **Otherwise, if:**
  - Has Generic Espionage: **yes**
- **Then do:**
  - Trigger event [STH_espionage.11](STH_espionage.11.md) after 5 days
- **Otherwise, if:**
  - Has policy: *"fed_section_31_policy"*
- **Then do:**
  - Trigger event [STH_espionage.14](STH_espionage.14.md) after 5 days
- **Otherwise:**
  - Trigger event [STH_espionage.12](STH_espionage.12.md) after 5 days
- Set country flag *"first_preftl_spynetwork"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_spynetwork_formed`

## Triggers (4)

Events this event fires:

- [Covert Report: Undercover Operation in place](STH_espionage.10.md) (`STH_espionage.10`) - from the event's own effects (not a specific option)
- [Spy Network Installed](STH_espionage.11.md) (`STH_espionage.11`) - from the event's own effects (not a specific option)
- [espionage.12.name](STH_espionage.12.md) (`STH_espionage.12`) - from the event's own effects (not a specific option)
- [Section 31 Report](STH_espionage.14.md) (`STH_espionage.14`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_espionage.2`](STH_espionage.2.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage.2`](STH_espionage.2.md) <- **this event**
- depth 1: [Covert Report: Undercover Operation in place](STH_espionage.10.md) (`STH_espionage.10`)
- depth 1: [Spy Network Installed](STH_espionage.11.md) (`STH_espionage.11`)
- depth 1: [espionage.12.name](STH_espionage.12.md) (`STH_espionage.12`)
- depth 1: [Section 31 Report](STH_espionage.14.md) (`STH_espionage.14`)

## Flags set by this event

`first_preftl_spynetwork`

---

[Events index](index.md) | [All areas](../index.md)
