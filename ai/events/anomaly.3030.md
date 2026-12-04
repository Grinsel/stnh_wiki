# Hard Shoulder

- **Type:** Event
- **ID:** `anomaly.3030`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3030](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3030)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Hard Shoulder (text key `anomaly.3030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_landing_ship` ([image](https://www.stnewhorizons.org/pictures/landing_ship.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

There is a ship idling on the plains of \[From.GetName\], its sensors reacting to the \[Root.GetName\] in orbit around the planet.

The \[Root.GetName\]'s crew have been unable to confirm exactly when the craft was abandoned - for it is abandoned - or who left it there, or where they are now. According to Science Officer \[Root.GetLeaderName\], remotely activating the lightly armed ship would be trivial, should we wish to add it to our fleets.

## Options (2)

1. No one will miss it, surely.
2. We don't know whence it came or where it is going. Dismantle it.

## Option 1 of 2: No one will miss it, surely.

Button text key: `anomaly.3030.a`

**Tooltip:** *Gain a Corvette-class ship.* (key `anomaly.3030.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
    - Remember this as target *"owner_country"*
    - **Create a new fleet:**
      - Name: NAME Greased Lightning
      - **Effect:**
        - Transfer ownership to: The previous scope
        - **Create Ship Design:**
          - Design: Promellian Battlecruiser
        - **Create a new ship:**
          - Graphical Culture: Pirate 01
          - Name: NAME Abandoned Alien Vessel
          - Design: Last Created Design
          - Upgradable: **no**
        - Set Location: From

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Option 2 of 2: We don't know whence it came or where it is going. Dismantle it.

Button text key: `anomaly.3030.b.phobe`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 1, option 2

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Hard Shoulder](https://www.stnewhorizons.org/ai/events/anomaly.3030.md) (`anomaly.3030`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
