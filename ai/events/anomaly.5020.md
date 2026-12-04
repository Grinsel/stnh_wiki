# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.5020`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5020](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5020)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_cargoship_caravan` ([image](https://www.stnewhorizons.org/pictures/cargoship_caravan.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

Several freighters under escort by the \[Root.GetName\] have dropped the cargo canisters carrying the Dathnak expeditionary force into New Baldarak's atmosphere. Moments later flashes can be seen coming from beneath the gas giant's cloud layer. The fighting appears to have started.

## Options (1)

1. Now we wait and see what happens next.

## Option 1 of 1: Now we wait and see what happens next.

Button text key: `anomaly.5020.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.5021](https://www.stnewhorizons.org/ai/events/anomaly.5021.md) after 35 days (random delay up to 40 days)

### Triggers events

- [Expeditionary Force Seizes Control](https://www.stnewhorizons.org/ai/events/anomaly.5021.md) (`anomaly.5021`)

## Triggers (1)

Events this event fires:

- [Expeditionary Force Seizes Control](https://www.stnewhorizons.org/ai/events/anomaly.5021.md) (`anomaly.5021`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5020.md) (`anomaly.5020`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5020.md) (`anomaly.5020`) <- **this event**
- depth 1: [Expeditionary Force Seizes Control](https://www.stnewhorizons.org/ai/events/anomaly.5021.md) (`anomaly.5021`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
