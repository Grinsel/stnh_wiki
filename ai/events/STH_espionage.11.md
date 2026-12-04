# Spy Network Installed

- **Type:** Event
- **ID:** `STH_espionage.11`
- **Listed in:** [Events > STH_espionage](https://www.stnewhorizons.org/ai/events/groups/sth-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.11](https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage` (faction: generic, category: misc, 10 events)
- **Title:** Spy Network Installed (text key `espionage.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genericEspionage` ([image](https://www.stnewhorizons.org/pictures/genericEspionage.webp))
- **Source file:** `STH_espionage.txt`

## Description

Our presence in the \[from.target.GetName\] has taken on a clandestine aspect: Spymaster \[from.leader.GetName\] has engaged Espionage protocols. Our newly-established Spy Network will allow us to observe \[from.target.GetAdj\] activities, infiltrating and intervening where necessary.

## Trigger Conditions

The event can only fire if:

- The source -> Target exists

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

## Triggered By (1)

Events that fire this event:

- [`STH_espionage.2`](https://www.stnewhorizons.org/ai/events/STH_espionage.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_espionage.2`](https://www.stnewhorizons.org/ai/events/STH_espionage.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage.2`](https://www.stnewhorizons.org/ai/events/STH_espionage.2.md)
- depth 1: [Covert Report: Undercover Operation in place](https://www.stnewhorizons.org/ai/events/STH_espionage.10.md) (`STH_espionage.10`)
- depth 1: [Spy Network Installed](https://www.stnewhorizons.org/ai/events/STH_espionage.11.md) (`STH_espionage.11`) <- **this event**
- depth 1: [espionage.12.name](https://www.stnewhorizons.org/ai/events/STH_espionage.12.md) (`STH_espionage.12`)
- depth 1: [Section 31 Report](https://www.stnewhorizons.org/ai/events/STH_espionage.14.md) (`STH_espionage.14`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
