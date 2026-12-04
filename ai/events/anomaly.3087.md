# \[book_writer.GetName\]

- **Type:** Event
- **ID:** `anomaly.3087`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3087](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3087)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** \[book_writer.GetName\] (text key `anomaly.3087.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

We understand that you have found the only surviving copy of "The Prince," a text of significant historical and cultural importance to our people.

We thought it irrevocably lost to a pirate raid years ago, but we are grateful to see that it found its way into civilized hands.

Will you return it to us? We will gladly transfer some Energy Credits for your trouble.

## Options (1)

1. But of course.

## Option 1 of 1: But of course.

Button text key: `anomaly.3087.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Energy Credits
  - `value = 18`
  - `min = 250`
  - `max = 5000`
- **Target "book writer":**
  - Apply opinion modifier *"opinion_literary_savior"* towards The root scope

## Triggered By (1)

Events that fire this event:

- [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`) - via option 2 "We will return it to its proper owners. Hail them."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`)
- depth 1: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3087.md) (`anomaly.3087`) <- **this event**
- depth 1: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3088.md) (`anomaly.3088`)
- depth 2: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3089.md) (`anomaly.3089`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
