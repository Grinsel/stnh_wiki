# Pattern of Interference

- **Type:** Event
- **ID:** `STH_espionage.9004`
- **Listed in:** [Events > STH_espionage](https://www.stnewhorizons.org/ai/events/groups/sth-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9004](https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage` (faction: generic, category: misc, 10 events)
- **Title:** Pattern of Interference (text key `STH_espionage.9004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genericEspionage` ([image](https://www.stnewhorizons.org/pictures/genericEspionage.webp))
- **Source file:** `STH_espionage.txt`

## Description

This is not an isolated incident. A second \[From.GetAdj\] operation has confirmed a sustained pattern of interference against the \[Root.GetName\]. Diplomats who once urged discretion now demand that their conduct be recorded in every appropriate subspace channel.

## Options (1)

1. The pattern is clear.

## Option 1 of 1: The pattern is clear.

Button text key: `STH_espionage.9004.a`

## Triggered By (1)

Events that fire this event:

- [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`) - via option 6 "Expose their interference."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`)
- depth 1: [Interference Exposed](https://www.stnewhorizons.org/ai/events/STH_espionage.9002.md) (`STH_espionage.9002`)
- depth 1: [Federation Council Hearing](https://www.stnewhorizons.org/ai/events/STH_espionage.9003.md) (`STH_espionage.9003`)
- depth 1: [Pattern of Interference](https://www.stnewhorizons.org/ai/events/STH_espionage.9004.md) (`STH_espionage.9004`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
