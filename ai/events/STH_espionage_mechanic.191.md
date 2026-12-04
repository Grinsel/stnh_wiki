# Undine Agent Found

- **Type:** Event
- **ID:** `STH_espionage_mechanic.191`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.191](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.191)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Undine Agent Found (text key `STH_espionage_mechanic.191.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineThreat` ([image](https://www.stnewhorizons.org/pictures/undineThreat.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

\[From.GetName\] of the \[FromFrom.GetName\] has been revealed to be an imposter. The \[FromFrom.GetName\] authorities attempted to capture \[From.GetName\], but \[From.GetSheHe\] was killed in the process.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Trigger event [STH_espionage_mechanic.193](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.193.md) after 1 days

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_espionage_mechanic.191.a`

## Triggers (1)

Events this event fires:

- [Undine Agent Found](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.193.md) (`STH_espionage_mechanic.193`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Undine Agent Found](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.191.md) (`STH_espionage_mechanic.191`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Undine Agent Found](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.191.md) (`STH_espionage_mechanic.191`) <- **this event**
- depth 1: [Undine Agent Found](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.193.md) (`STH_espionage_mechanic.193`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
