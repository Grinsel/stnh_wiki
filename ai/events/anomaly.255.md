# Apocalypse Past

- **Type:** Event
- **ID:** `anomaly.255`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.255](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.255)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Apocalypse Past (text key `anomaly.255.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_alien_city` ([image](https://www.stnewhorizons.org/pictures/alien_city.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

\[From.GetName\] was once home to a race of reasonably intelligent beings who destroyed themselves when they were seemingly only decades away from space flight. The planet has recovered from what must have been immense acts of senseless destruction, but it still bears very visible scars.

One of the few remaining ruins on the surface holds a reasonably well-preserved stone monolith inscribed with a message, quickly decoded by \[Root.GetLeaderName\]. It is a warning, from the last of the extinct species to whoever they believed would arise after their passing. It was the development of an "ultimate weapon" that was their downfall; some quirk in the psychology of this species evidently rendered deterrence through mutually assured destruction impossible.

Survivors, before dying of unknown causes soon after, hid this weaponry deep underground as destroying them was difficult, and left this message dissuade us from going looking for them.

## Options (2)

1. Then dissuaded we shall be.
2. Find those weapons.

## Option 1 of 2: Then dissuaded we shall be.

Button text key: `anomaly.255.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Option 2 of 2: Find those weapons.

Button text key: `anomaly.255.b`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The source:**
  - **Enable special project:**
    - Name: The Ultimate Weapon
    - Location: This
    - Owner: Root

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
- depth 2: [Apocalypse Past](https://www.stnewhorizons.org/ai/events/anomaly.255.md) (`anomaly.255`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
