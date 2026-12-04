# Alien Ruins

- **Type:** Event
- **ID:** `STH_minor_anomaly.101`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.101](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.101)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Alien Ruins (text key `STH_minor_anomaly.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_changelingObelisk` ([image](https://www.stnewhorizons.org/pictures/changelingObelisk.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

An obelisk has been discovered in the centre of the ruins of the largest plaza on \[From.GetName\]. Scans reveal an unusual morphogenic matrix inside the structure, similar but distinct from that of the Founders themselves.

Reporting this find back to command, \[Root.GetLeaderName\] is praised for \[Root.Leader.GetHerHis\] service to the gods and ordered to prepare the obelisk for fast transport to be analysed in a more fully equipped facility.

## Description variant 2 of 3

An obelisk has been discovered in the centre of the ruins of the largest plaza on \[From.GetName\]. Scans reveal an unusual morphogenic matrix inside the structure, similar but distinct from that of the Dominion's Founders.

Reporting this find back to \[Root.Owner.Capital.GetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] is instructed to prepare the obelisk for fast transport to be analysed in a more fully equipped facility.

## Description variant 3 of 3

An obelisk has been discovered in the centre of the ruins of the largest plaza on \[From.GetName\]. Scans reveal an unusual morphogenic matrix inside the structure.

Reporting this find back to \[Root.Owner.Capital.GetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] is instructed to prepare the obelisk for fast transport to be analysed in a more fully equipped facility.

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `STH_minor_anomaly.101.a`

### Effects

- **The owner:**
  - Large Plus Fixed Society Reward: **yes**
- **The leader:**
  - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.100.md) (`STH_minor_anomaly.100`) - via option 1 "Continue the survey."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.100.md) (`STH_minor_anomaly.100`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.100.md) (`STH_minor_anomaly.100`)
- depth 1: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.101.md) (`STH_minor_anomaly.101`) <- **this event**
- depth 1: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.102.md) (`STH_minor_anomaly.102`)
- depth 1: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.103.md) (`STH_minor_anomaly.103`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
