# Honours of the War

- **Type:** Event
- **ID:** `STH_klingon_houses.3053`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3053](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3053)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Honours of the War (text key `STH_klingon_houses.3053.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

The fighting has ended, and the High Council has reviewed the conduct of the Great Houses. Those who answered the Empire's call with courage and sacrifice are honoured before Qo'noS. Those who hesitated, withheld warriors, or sought advantage while others bled have been marked accordingly.

Every House now knows that loyalty in war is remembered after the blades are sheathed.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Has Active Tradition: Soldiers of the Empire

## Options (1)

1. Let honour be recorded.

## Option 1 of 1: Let honour be recorded.

Button text key: `STH_klingon_houses.3053.a`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)
- depth 5: [Honours of the War](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3053.md) (`STH_klingon_houses.3053`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
