# Section 31 Report

- **Type:** Event
- **ID:** `STH_espionage.14`
- **Listed in:** [Events > STH_espionage](https://www.stnewhorizons.org/ai/events/groups/sth-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.14](https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage` (faction: generic, category: misc, 10 events)
- **Title:** Section 31 Report (text key `STH_espionage.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_section31` ([image](https://www.stnewhorizons.org/pictures/section31.webp))
- **Source file:** `STH_espionage.txt`

## Description

As expected our Section 31 Operative REDACTED has attached themselves to \[from.leader.GetName\] and using them as cover has managed to infiltate the highest echalons of \[from.target.GetName\] government. We can now begin operations against them.

## Trigger Conditions

The event can only fire if:

- The source -> Target exists

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

## Triggered By (1)

Events that fire this event:

- [`STH_espionage.2`](https://www.stnewhorizons.org/ai/events/STH_espionage.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_espionage.2`](https://www.stnewhorizons.org/ai/events/STH_espionage.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage.2`](https://www.stnewhorizons.org/ai/events/STH_espionage.2.md)
- depth 1: [Covert Report: Undercover Operation in place](https://www.stnewhorizons.org/ai/events/STH_espionage.10.md) (`STH_espionage.10`)
- depth 1: [Spy Network Installed](https://www.stnewhorizons.org/ai/events/STH_espionage.11.md) (`STH_espionage.11`)
- depth 1: [espionage.12.name](https://www.stnewhorizons.org/ai/events/STH_espionage.12.md) (`STH_espionage.12`)
- depth 1: [Section 31 Report](https://www.stnewhorizons.org/ai/events/STH_espionage.14.md) (`STH_espionage.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
