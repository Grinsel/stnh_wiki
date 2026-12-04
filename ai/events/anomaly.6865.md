# Express Mail

- **Type:** Event
- **ID:** `anomaly.6865`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.6865](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.6865)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Express Mail (text key `anomaly.6865.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_gas_giant_station` ([image](https://www.stnewhorizons.org/pictures/gas_giant_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Once \[Root.GetName\] got close enough to scan the cargo pod it was assumed that the sensors were malfunctioning. The pod is built out of the exact same \[Owner.GetBioAlloy\] we ourselves use for spacebound structures. The likelihood that some alien beings would come up with this exact mixture is beyond unlikely, yet after recalibrating the scanners the same results appeared.

Upon opening the pod, the only thing greeting us was a collection of documents detailing exactly where we should assign each of our \[Owner.GetScientistPlural\] and what they should be asked to study. The instructions end on a fixed date, one that is scheduled to fall exactly 10 years from now.

## Options (2)

1. Send the notes back to \[Owner.Capital.GetName\].
2. This has rattled us.

## Option 1 of 2: Send the notes back to \[Owner.Capital.GetName\].

Button text key: `anomaly.6865.a`

### Effects

- **The owner:**
  - Apply modifier **"Unexplained Insights"** for 10 years
  - **Give Specimen:**
    - Key: Loopmail
  - ***Behind the scenes:***
    - Trigger event [anomaly.6870](https://www.stnewhorizons.org/ai/events/anomaly.6870.md) after 3600 days

### Triggers events

- [Closing the Loop](https://www.stnewhorizons.org/ai/events/anomaly.6870.md) (`anomaly.6870`)

## Option 2 of 2: This has rattled us.

Button text key: `anomaly.6865.b`

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**

## Triggers (1)

Events this event fires:

- [Closing the Loop](https://www.stnewhorizons.org/ai/events/anomaly.6870.md) (`anomaly.6870`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Express Mail](https://www.stnewhorizons.org/ai/events/anomaly.6865.md) (`anomaly.6865`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Express Mail](https://www.stnewhorizons.org/ai/events/anomaly.6865.md) (`anomaly.6865`) <- **this event**
- depth 1: [Closing the Loop](https://www.stnewhorizons.org/ai/events/anomaly.6870.md) (`anomaly.6870`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
