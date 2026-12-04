# Memorial

- **Type:** Event
- **ID:** `STH_memorial_event.50`
- **Listed in:** [Events > STH_memorial_event](https://www.stnewhorizons.org/ai/events/groups/sth-memorial-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.50](https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.50)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_memorial_event` (faction: generic, category: anomaly, 14 events)
- **Title:** Memorial (text key `STH_memorial_event.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_memorial1` ([image](https://www.stnewhorizons.org/pictures/memorial1.webp))
- **Source file:** `STH_anomaly_memorial.txt`

## Description

While \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] recovered from \[Root.Leader.GetHerHis\] breakdown in sickbay, more and more of the \[Root.GetFleetName\]'s crew have reported strange nightmares which have begun to impact their day to day work.

Many are convinced they themselves participated in a massacre on Tarakis, the name they believe now departed alien colonists gave to \[From.GetName\], despite the impossibility of their being involved.

The Executive Officer has recommended a further analysis of the world to better identify a resolution.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this globally as target *"terakis"*
  - Rename to **"Terakis"**

## Options (1)

1. Conduct a second survey of \[From.GetName\].

## Option 1 of 1: Conduct a second survey of \[From.GetName\].

Button text key: `STH_memorial_event.50.a`

### Effects

- **Enable special project:**
  - Name: Secondary Survey
  - Owner: Root.Owner
  - Location: Event Target:Terakis

## Triggered By (3)

Events that fire this event:

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.10.md) (`STH_memorial_event.10`) - via option 1 "Unfortunate."
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.20.md) (`STH_memorial_event.20`) - via option 1 "Unfortunate."
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.21.md) (`STH_memorial_event.21`) - via option 1 "Unfortunate."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Surface Dilithium Deposits](https://www.stnewhorizons.org/ai/events/STH_memorial_event.1.md) (`STH_memorial_event.1`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Surface Dilithium Deposits](https://www.stnewhorizons.org/ai/events/STH_memorial_event.1.md) (`STH_memorial_event.1`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.2.md) (`STH_memorial_event.2`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.10.md) (`STH_memorial_event.10`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.20.md) (`STH_memorial_event.20`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.21.md) (`STH_memorial_event.21`)
- depth 3: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.50.md) (`STH_memorial_event.50`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
