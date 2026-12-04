# The Acheron Signal

- **Type:** Event
- **ID:** `STH_lembatta.1`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.1](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Acheron Signal (text key `STH_lembatta.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

As our expedition enters the Lembatta Cluster, long-range sensors isolate a weak, repeating transponder pulse from the outer lanes. The signal format matches the Acheron Survey, a deep-range mission believed lost decades ago after it vanished within the cluster.

The first navigational fix identifies six landmarks: the Acheron Beacon, the Talaris Wreck Field, the Sable Moon, the Veil Relay, Havenfall, and a hidden Citadel Node at the cluster's core. Only the Beacon is safe enough to approach now; each later site will need evidence recovered from the last.

If the pulse is genuine, then the Lembatta expedition is no longer merely a survey mission. It is now also a search for the fate of those who came here first.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"lembatta_site_outer_buoy_unlocked"* is set
  - **Not:** Country flag *"lembatta_site_outer_buoy_complete"* is set
- **Then do:**
  - Trigger event [STH_lembatta.100](https://www.stnewhorizons.org/ai/events/STH_lembatta.100.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Expedition to the Lembatta Cluster](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.50.md) (`STH_expedition_situations.50`) - via option 2 "Start the Expedition."

## Triggers (1)

Events this event fires:

- [`STH_lembatta.100`](https://www.stnewhorizons.org/ai/events/STH_lembatta.100.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Expedition to the Lembatta Cluster](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.50.md) (`STH_expedition_situations.50`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Expedition to the Lembatta Cluster](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.50.md) (`STH_expedition_situations.50`)
- depth 1: [The Acheron Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.1.md) (`STH_lembatta.1`) <- **this event**
- depth 2: [`STH_lembatta.100`](https://www.stnewhorizons.org/ai/events/STH_lembatta.100.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
