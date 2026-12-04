# Old Gods: Shrine to the Undaunted

- **Type:** Event
- **ID:** `anomaly.166`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.166](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.166)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Old Gods: Shrine to the Undaunted (text key `anomaly.166.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

After days of careful, and at times excruciating effort, Science Officer \[Root.GetLeaderName\] has retrieved the Doctrine of the Undaunted: a humble textile scroll coated with a sturdy plastic polymer. The scroll has been brought back to the \[Root.GetName\] for further analysis.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Old Gods Chain
    - Counter: Shrines Searched
    - `amount = 1`

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Destroy Ambient Object: This
  - **The owner:**
    - **If the following is true:**
      - **Has Completed Event Chain Counter:**
        - Event Chain: Old Gods Chain
        - Counter: Shrines Searched
    - **Then do:**
      - Trigger event [anomaly.168](https://www.stnewhorizons.org/ai/events/anomaly.168.md)

### Triggers events

- [Old Gods: Revelation](https://www.stnewhorizons.org/ai/events/anomaly.168.md) (`anomaly.168`)

## Triggers (1)

Events this event fires:

- [Old Gods: Revelation](https://www.stnewhorizons.org/ai/events/anomaly.168.md) (`anomaly.168`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Old Gods: Shrine to the Benefactress](https://www.stnewhorizons.org/ai/events/anomaly.165.md) (`anomaly.165`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Old Gods: Shrine to the Benefactress](https://www.stnewhorizons.org/ai/events/anomaly.165.md) (`anomaly.165`)
- depth 1: [Old Gods: Revelation](https://www.stnewhorizons.org/ai/events/anomaly.168.md) (`anomaly.168`)
- depth 2: [Old Gods: Shrine to the Undaunted](https://www.stnewhorizons.org/ai/events/anomaly.166.md) (`anomaly.166`) <- **this event**
- depth 2: [Old Gods: Shrine to the Percipient](https://www.stnewhorizons.org/ai/events/anomaly.167.md) (`anomaly.167`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
