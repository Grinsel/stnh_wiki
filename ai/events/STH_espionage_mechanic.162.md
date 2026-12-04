# Infiltration Successful

- **Type:** Event
- **ID:** `STH_espionage_mechanic.162`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.162](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.162)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Infiltration Successful (text key `STH_espionage_mechanic.162.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

The Undine infiltrator posing as \[From.GetCaptainTitle\] \[FromFrom.Leader.GetName\] has been successfully exfiltrated from \[FromFrom.Leader.GetHerHis\] post in the \[FromFrom.GetName\] minutes before the fleet engaged our \[FromFromFrom.GetName\]. In addition, several kiloquads of \[From.GetName\] ship schematics have been stolen.

## Trigger Conditions

The event can only fire if:

- FROMFROM exists
- **FROMFROM:**
  - The leader exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - **The leader:**
    - Root Get Fleet Exfiltration Bonus: **yes**
    - **Kill leader:**
      - Show Notification: **no**

## Options (1)

1. Mission Complete.

## Option 1 of 1: Mission Complete.

Button text key: `STH_espionage_mechanic.162.a`

## Triggered By (1)

Events that fire this event:

- [`STH_espionage_mechanic.160`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.160.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_espionage_mechanic.160`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.160.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.160`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.160.md)
- depth 1: [Missing \[Root.GetCaptainTitle\]](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.161.md) (`STH_espionage_mechanic.161`)
- depth 1: [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.162.md) (`STH_espionage_mechanic.162`) <- **this event**
- depth 1: [Ships Damaged prior to Combat](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.163.md) (`STH_espionage_mechanic.163`)
- depth 1: [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.164.md) (`STH_espionage_mechanic.164`)
- depth 1: [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.165.md) (`STH_espionage_mechanic.165`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
