# Tactical Terraforming

- **Type:** Event
- **ID:** `anomaly.231`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.231](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.231)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Tactical Terraforming (text key `anomaly.231.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_atmospheric_entry` ([image](https://www.stnewhorizons.org/pictures/atmospheric_entry.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

Science Officer \[Root.GetLeaderName\] reports that \[From.From.GetName\] can indeed be terraformed! A narrow window of opportunity is expected to open shortly, as the planet enters a particularly unstable phase of its cycle lasting a couple of months. \[Root.GetLeaderName\] believes that miniaturized explosive charges delivered to the planet's crust and strategic irradiation of the atmosphere during this time will halt \[From.From.GetName\]'s tumultuous changes and stabilize it in a form somewhat more suitable for sustaining life.

A Special Project has been issued, but we do not have much time.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The source's source:**
  - **Enable special project:**
    - Name: Grimacing Planet
    - Location: This
    - Owner: Root.Owner

## Triggered By (1)

Events that fire this event:

- [Grimacing](https://www.stnewhorizons.org/ai/events/anomaly.230.md) (`anomaly.230`) - via option 2 "The \[Root.GetName\] will have its 200 credits."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Grimacing](https://www.stnewhorizons.org/ai/events/anomaly.230.md) (`anomaly.230`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Grimacing](https://www.stnewhorizons.org/ai/events/anomaly.230.md) (`anomaly.230`)
- depth 1: [Tactical Terraforming](https://www.stnewhorizons.org/ai/events/anomaly.231.md) (`anomaly.231`) <- **this event**
- depth 1: [Tactical Terraforming Failed](https://www.stnewhorizons.org/ai/events/anomaly.232.md) (`anomaly.232`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
