# Freed \[Root.GetSpeciesAdj\] Captives

- **Type:** Event
- **ID:** `anomaly.3102`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3102](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Freed \[Root.GetSpeciesAdj\] Captives (text key `anomaly.3102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

\[Root.GetRulerTitle\], this is the crew of the Luxion.

The plan went off without a hitch. Once you started bombarding the base directly, the guards took to their ships, and we were able to break down the cell door. The lifeboats were unguarded, and it seems you kept the pirates busy enough that they did not care much about our escape.

## Options (1)

1. Welcome home, jailbreakers.

## Option 1 of 1: Welcome home, jailbreakers.

Button text key: `anomaly.3102.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.3105](https://www.stnewhorizons.org/ai/events/anomaly.3105.md)

### Triggers events

- [The Ransomeers: All's Well?](https://www.stnewhorizons.org/ai/events/anomaly.3105.md) (`anomaly.3105`)

## Triggered By (1)

Events that fire this event:

- [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`) - via option 1 "Scan all frequencies."

## Triggers (1)

Events this event fires:

- [The Ransomeers: All's Well?](https://www.stnewhorizons.org/ai/events/anomaly.3105.md) (`anomaly.3105`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`)
- depth 1: [Freed \[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3102.md) (`anomaly.3102`) <- **this event**
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3103.md) (`anomaly.3103`)
- depth 2: [The Ransomeers: All's Well?](https://www.stnewhorizons.org/ai/events/anomaly.3105.md) (`anomaly.3105`)
- depth 2: [The Ransomeers: Smoke and Ashes](https://www.stnewhorizons.org/ai/events/anomaly.3104.md) (`anomaly.3104`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
