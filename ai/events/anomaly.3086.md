# The Prince, Legible

- **Type:** Event
- **ID:** `anomaly.3086`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3086](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3086)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Prince, Legible (text key `anomaly.3086.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_throne_room` ([image](https://www.stnewhorizons.org/pictures/throne_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The text - its title roughly translates to "Regional Ruler" - is written in a presumably ancient dialect of the \[book_writer.GetSpeciesAdj\] tongue spoken in the \[book_writer.GetName\].

The text is doubtlessly of some historical import to them, and might contain valuable insights.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
    - Country type is **Fail text**
    - Has communications with The root scope
    - **Not:** Is Country: Root
    - **Not:** Has **Gestalt Consciousness** ethic
    - **Not:** Is Xenophobe
  - Remember this as target *"book_writer"*

## Options (3)

1. Let us divine its secrets - they need not know.
2. We will return it to its proper owners. Hail them.
3. Their prose is pedestrian, their ideas weak. Hail them.

## Option 1 of 3: Let us divine its secrets - they need not know.

Button text key: `anomaly.3086.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 6`
  - `min = 40`
  - `max = 100`

## Option 2 of 3: We will return it to its proper owners. Hail them.

Button text key: `anomaly.3086.b`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has civic **Determined Exterminator**
  - Has civic **Fanatic Purifiers**

### Effects

- Trigger event [anomaly.3087](https://www.stnewhorizons.org/ai/events/anomaly.3087.md)

### Triggers events

- [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3087.md) (`anomaly.3087`)

## Option 3 of 3: Their prose is pedestrian, their ideas weak. Hail them.

Button text key: `anomaly.3086.c`

### Shows if

The option is only shown if:

- **Any one of:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic
  - Has civic **Determined Exterminator**
  - Has civic **Fanatic Purifiers**
  - **Opinion:**
    - Who: Event Target:Book Writer
    - Value: fewer than 11

### Effects

- Trigger event [anomaly.3088](https://www.stnewhorizons.org/ai/events/anomaly.3088.md)

### Triggers events

- [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3088.md) (`anomaly.3088`)

## Triggers (2)

Events this event fires:

- [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3087.md) (`anomaly.3087`) - from option 2
- [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3088.md) (`anomaly.3088`) - from option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Prince, Legible](https://www.stnewhorizons.org/ai/events/anomaly.3086.md) (`anomaly.3086`) <- **this event**
- depth 1: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3087.md) (`anomaly.3087`)
- depth 1: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3088.md) (`anomaly.3088`)
- depth 2: [\[book_writer.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.3089.md) (`anomaly.3089`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
