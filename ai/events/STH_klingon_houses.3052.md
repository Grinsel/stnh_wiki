# Imperial War Muster

- **Type:** Event
- **ID:** `STH_klingon_houses.3052`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3052](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3052)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Imperial War Muster (text key `STH_klingon_houses.3052.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

The High Council has called the banners. Loyal Great Houses have answered with ships, warriors, and material support for the Empire's war effort. Disloyal Houses have delayed, argued protocol, or sent less than honour demands.

Their conduct will be remembered.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Has Active Tradition: Soldiers of the Empire

## Options (1)

1. The Empire goes to war as one.

## Option 1 of 1: The Empire goes to war as one.

Button text key: `STH_klingon_houses.3052.a`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.3050`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3050.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_houses.3050`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3050.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_houses.3050`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3050.md)
- depth 1: [Imperial War Muster](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3052.md) (`STH_klingon_houses.3052`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
