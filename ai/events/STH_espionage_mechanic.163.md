# Ships Damaged prior to Combat

- **Type:** Event
- **ID:** `STH_espionage_mechanic.163`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.163](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.163)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Ships Damaged prior to Combat (text key `STH_espionage_mechanic.163.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle2` ([image](https://www.stnewhorizons.org/pictures/spaceBattle2.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

A number of ships in the \[FromFrom.GetName\] have suffered damage minutes before the fleet engaged the \[From.GetName\]. Sabotage would appear to be the most likely explanation.

## Trigger Conditions

The event can only fire if:

- FROMFROM exists
- **FROMFROM:**
  - The leader exists

## Options (1)

1. Security on full alert.

## Option 1 of 1: Security on full alert.

Button text key: `STH_espionage_mechanic.163.a`

## Triggered By (1)

Events that fire this event:

- [`STH_espionage_mechanic.160`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.160.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_espionage_mechanic.160`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.160.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.160`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.160.md)
- depth 1: [Missing \[Root.GetCaptainTitle\]](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.161.md) (`STH_espionage_mechanic.161`)
- depth 1: [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.162.md) (`STH_espionage_mechanic.162`)
- depth 1: [Ships Damaged prior to Combat](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.163.md) (`STH_espionage_mechanic.163`) <- **this event**
- depth 1: [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.164.md) (`STH_espionage_mechanic.164`)
- depth 1: [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.165.md) (`STH_espionage_mechanic.165`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
