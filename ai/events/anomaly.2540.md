# Alien Mural

- **Type:** Event
- **ID:** `anomaly.2540`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2540](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2540)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Alien Mural (text key `anomaly.2540.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_alien_ruins` ([image](https://www.stnewhorizons.org/pictures/alien_ruins.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

While conducting surface scans of \[From.GetName\], \[Owner.GetScientistCapital\] \[Root.GetLeaderName\] aboard the \[Root.GetName\] discovered what appears to be an artificially carved slab of rock covered in alien writing. No other signs of alien activity on the \[From.GetPlanetMoon\] have been detected, and exactly how this mural came to be here is a mystery. We have prepared a special project to translate the text.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Translate Alien Mural
    - Location: This
    - Owner: Root

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Alien Mural](https://www.stnewhorizons.org/ai/events/anomaly.2540.md) (`anomaly.2540`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
