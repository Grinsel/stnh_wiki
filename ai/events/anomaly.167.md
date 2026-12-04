# Old Gods: Shrine to the Percipient

- **Type:** Event
- **ID:** `anomaly.167`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.167](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.167)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Old Gods: Shrine to the Percipient (text key `anomaly.167.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

Science Officer \[Root.GetLeaderName\] has reported back from the Percipient's shrine.

Its walls are inlaid with logographic script, heavily distorted by layers of a protective lacquer. Initial attempts to decipher this text failed; its grammar is too distinct from other linguistic groups we've encountered. The crew of the \[Root.GetName\] tried removing the protective lacquer for a clearer view, but to no avail.

The mission was about to be declared a failure when - on the cusp of an irritated outburst - \[Root.GetLeaderName\] suddenly began to perceive discrete lines of coherent text.

It did not take the crew long to utilize these insights as a codex. Soon they had the ceiling, walls and floor imaged in a spiral pattern: part of a broader picture which we believe may be completed using texts from the other shrines.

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
- depth 2: [Old Gods: Shrine to the Undaunted](https://www.stnewhorizons.org/ai/events/anomaly.166.md) (`anomaly.166`)
- depth 2: [Old Gods: Shrine to the Percipient](https://www.stnewhorizons.org/ai/events/anomaly.167.md) (`anomaly.167`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
