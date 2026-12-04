# \[book_writer.GetName\]

- **Type:** Event
- **ID:** `anomaly.3088`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3088](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3088)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** \[book_writer.GetName\] (text key `anomaly.3088.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

We understand that you have found the only surviving copy of "The Prince," a text of significant historical and cultural importance to our people.

We thought it irrevocably lost to a pirate raid years ago, but we are grateful to see that it found its way into civilized hands.

Will you return it to us?

## Options (3)

1. No. In fact, we think it is bad.
2. No. The written word is the tool of liars.
3. You and your words will be destroyed.

## Option 1 of 3: No. In fact, we think it is bad.

Button text key: `anomaly.3088.a`

### Effects

- Trigger event [anomaly.3089](https://www.stnewhorizons.org/ai/events/anomaly.3089.md)

### Triggers events

- [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3089.md) (`anomaly.3089`)

## Option 2 of 3: No. The written word is the tool of liars.

Button text key: `anomaly.3088.b`

### Effects

- Trigger event [anomaly.3089](https://www.stnewhorizons.org/ai/events/anomaly.3089.md)

### Triggers events

- [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3089.md) (`anomaly.3089`)

## Option 3 of 3: You and your words will be destroyed.

Button text key: `anomaly.3088.c`

### Shows if

The option is only shown if:

- Has civic **Determined Exterminator**

### Effects

- Trigger event [anomaly.3089](https://www.stnewhorizons.org/ai/events/anomaly.3089.md)

### Triggers events

- [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3089.md) (`anomaly.3089`)

## Triggered By (1)

Events that fire this event:

- [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`) - via option 3 "Their prose is pedestrian, their ideas weak. Hail them."

## Triggers (1)

Events this event fires:

- [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3089.md) (`anomaly.3089`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`)
- depth 1: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3087.md) (`anomaly.3087`)
- depth 1: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3088.md) (`anomaly.3088`) <- **this event**
- depth 2: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3089.md) (`anomaly.3089`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
