# \[book_writer.GetName\]

- **Type:** Event
- **ID:** `anomaly.3089`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3089](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3089)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** \[book_writer.GetName\] (text key `anomaly.3089.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

You can't criticize our literature!

You will regret this!

## Options (2)

1. Heh, bookworms.
2. Pitiful organics.

## Option 1 of 2: Heh, bookworms.

Button text key: `anomaly.3089.a`

### Shows if

The option is only shown if:

- **Not:** Has civic **Determined Exterminator**

### Effects

- **Target "book writer":**
  - Apply opinion modifier *"opinion_book_burner"* towards The root scope

## Option 2 of 2: Pitiful organics.

Button text key: `anomaly.3089.b`

### Shows if

The option is only shown if:

- Has civic **Determined Exterminator**

### Effects

- **Target "book writer":**
  - Apply opinion modifier *"opinion_book_burner"* towards The root scope

## Triggered By (1)

Events that fire this event:

- [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3088.md) (`anomaly.3088`) - via option 1 "No. In fact, we think it is bad.", option 2 "No. The written word is the tool of liars.", option 3 "You and your words will be destroyed."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`)
- depth 1: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3087.md) (`anomaly.3087`)
- depth 1: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3088.md) (`anomaly.3088`)
- depth 2: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3089.md) (`anomaly.3089`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
