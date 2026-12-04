# Eddic, Monolithic

- **Type:** Event
- **ID:** `anomaly.120`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.120](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.120)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Eddic, Monolithic (text key `anomaly.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_alien_city` ([image](https://www.stnewhorizons.org/pictures/alien_city.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

\[From.GetName\] is uninhabited and indeed uninhabitable, but not unvisited. Its surface is littered with tall cenotaphs carved from some mineral not native to the planet; evidently placed here by some artistically-inclined spacefaring race. The monoliths' flowing lines deftly chart a history so fantastical it must surely be fictional.

Surely.

## Options (2)

1. Image them for the archives.
2. They are... beautiful.

## Option 1 of 2: Image them for the archives.

Button text key: `anomaly.120.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Option 2 of 2: They are... beautiful.

Button text key: `anomaly.120.b`

**Tooltip:** *Make digital reproductions of the monoliths widely available in our Empire.* (key `anomaly.120.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
    - Has **Gestalt Consciousness** ethic

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 2 days
    - **If the following is true:**
      - **Count Owned Pop Amount:**
        - **Where:**
          - Has Any Ethic: **yes**
          - **Not:** Has **Xenophile** ethic
        - Count: more than 1200
    - **Then do:**
      - **Repeat while:**
        - `count = 6`
        - **Pop Group Transfer Ethic:**
          - ETHOS: Xenophile
          - +100 Amount
      - Set country flag *"eddic_1"*
      - Trigger event [anomaly.121](https://www.stnewhorizons.org/ai/events/anomaly.121.md) after 4 days
    - **Otherwise, if:**
      - **Count Owned Pop Amount:**
        - **Where:**
          - Has Any Ethic: **yes**
          - **Not:** Has **Xenophile** ethic
        - Count: more than 600
    - **Then do:**
      - **Repeat while:**
        - `count = 3`
        - **Pop Group Transfer Ethic:**
          - ETHOS: Xenophile
          - +100 Amount
      - Set country flag *"eddic_2"*
      - Trigger event [anomaly.121](https://www.stnewhorizons.org/ai/events/anomaly.121.md) after 4 days

### Triggers events

- [Eddic, Monolithic](https://www.stnewhorizons.org/ai/events/anomaly.121.md) (`anomaly.121`)
- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

### Flags set

`eddic_1`, `eddic_2`

## Triggers (2)

Events this event fires:

- [Eddic, Monolithic](https://www.stnewhorizons.org/ai/events/anomaly.121.md) (`anomaly.121`) - from option 2
- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 1, option 2

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Eddic, Monolithic](https://www.stnewhorizons.org/ai/events/anomaly.120.md) (`anomaly.120`) <- **this event**

## Flags set by this event

`eddic_1`, `eddic_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
