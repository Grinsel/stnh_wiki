# Interference Exposed

- **Type:** Event
- **ID:** `STH_espionage.9002`
- **Listed in:** [Events > STH_espionage](https://www.stnewhorizons.org/ai/events/groups/sth-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9002](https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage` (faction: generic, category: misc, 10 events)
- **Title:** Interference Exposed (text key `STH_espionage.9002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genericEspionage` ([image](https://www.stnewhorizons.org/pictures/genericEspionage.webp))
- **Source file:** `STH_espionage.txt`

## Description

The \[From.GetName\] has made evidence of our intelligence activity public. Their message has spread across diplomatic subspace channels, and our representatives now face uncomfortable questions from governments that had preferred not to know.

## Options (1)

1. Deny everything.

## Option 1 of 1: Deny everything.

Button text key: `STH_espionage.9002.a`

## Triggered By (1)

Events that fire this event:

- [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`) - via option 6 "Expose their interference."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`)
- depth 1: [Interference Exposed](https://www.stnewhorizons.org/ai/events/STH_espionage.9002.md) (`STH_espionage.9002`) <- **this event**
- depth 1: [Federation Council Hearing](https://www.stnewhorizons.org/ai/events/STH_espionage.9003.md) (`STH_espionage.9003`)
- depth 1: [Pattern of Interference](https://www.stnewhorizons.org/ai/events/STH_espionage.9004.md) (`STH_espionage.9004`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
