# \[Root.GetSpeciesAdj\] Captives

- **Type:** Event
- **ID:** `anomaly.3103`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3103](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** \[Root.GetSpeciesAdj\] Captives (text key `anomaly.3103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Hel-

-re no lifeboats, we-

-andoned, collapse im-

\------------------------

## Options (2)

1. Captain?
2. ...

## Option 1 of 2: Captain?

Button text key: `anomaly.3103.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** ............... ............... ............... ............... ............... ...............

## Option 2 of 2: ...

Button text key: `anomaly.3103.b`

### Effects

- Trigger event [anomaly.3104](https://www.stnewhorizons.org/ai/events/anomaly.3104.md)

### Triggers events

- [The Ransomeers: Smoke and Ashes](https://www.stnewhorizons.org/ai/events/anomaly.3104.md) (`anomaly.3104`)

## Triggered By (1)

Events that fire this event:

- [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`) - via option 1 "Scan all frequencies."

## Triggers (1)

Events this event fires:

- [The Ransomeers: Smoke and Ashes](https://www.stnewhorizons.org/ai/events/anomaly.3104.md) (`anomaly.3104`) - from option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`)
- depth 1: [Freed \[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3102.md) (`anomaly.3102`)
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3103.md) (`anomaly.3103`) <- **this event**
- depth 2: [The Ransomeers: All's Well?](https://www.stnewhorizons.org/ai/events/anomaly.3105.md) (`anomaly.3105`)
- depth 2: [The Ransomeers: Smoke and Ashes](https://www.stnewhorizons.org/ai/events/anomaly.3104.md) (`anomaly.3104`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
