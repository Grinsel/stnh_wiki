# Tal Shiar Activity Detected

- **Type:** Event
- **ID:** `STH_espionage_mechanic.9501`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.9501](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.9501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Tal Shiar Activity Detected (text key `STH_espionage_mechanic.9501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

Intercepted subspace traffic, missing diplomatic records, and sudden shifts in regional opinion suggest that Romulan intelligence assets are active nearby. Nothing can be proven, of course. That is usually the point.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Target "sth romulan covert pressure source" exists
- **Target "sth romulan covert pressure source":**
  - Has Tal Shiar: **yes**
  - **Not:** Is the same as The root scope

## Options (1)

1. Keep watching the shadows.

## Option 1 of 1: Keep watching the shadows.

Button text key: `STH_espionage_mechanic.9501.a`

## Triggered By (1)

Events that fire this event:

- [`STH_espionage_mechanic.9500`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9500.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_espionage_mechanic.9500`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9500.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.9500`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9500.md)
- depth 1: [Tal Shiar Activity Detected](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9501.md) (`STH_espionage_mechanic.9501`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
