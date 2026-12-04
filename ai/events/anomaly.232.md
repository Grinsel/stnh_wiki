# Tactical Terraforming Failed

- **Type:** Event
- **ID:** `anomaly.232`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.232](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.232)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Tactical Terraforming Failed (text key `anomaly.232.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_atmospheric_entry` ([image](https://www.stnewhorizons.org/pictures/atmospheric_entry.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The crew of the \[Root.GetName\] are disappointed to report that the window of opportunity for terraforming \[From.From.GetName\] has closed, despite their best efforts to identify it in time. Another opportunity is unlikely to arise for another few centuries.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

## Triggered By (1)

Events that fire this event:

- [Grimacing](https://www.stnewhorizons.org/ai/events/anomaly.230.md) (`anomaly.230`) - via option 2 "The \[Root.GetName\] will have its 200 credits."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Grimacing](https://www.stnewhorizons.org/ai/events/anomaly.230.md) (`anomaly.230`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Grimacing](https://www.stnewhorizons.org/ai/events/anomaly.230.md) (`anomaly.230`)
- depth 1: [Tactical Terraforming](https://www.stnewhorizons.org/ai/events/anomaly.231.md) (`anomaly.231`)
- depth 1: [Tactical Terraforming Failed](https://www.stnewhorizons.org/ai/events/anomaly.232.md) (`anomaly.232`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
