# Echoes from the Deep

- **Type:** Event
- **ID:** `anomaly.4049`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4049](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4049)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Echoes from the Deep (text key `anomaly.4045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_unspeakable_horror` ([image](https://www.stnewhorizons.org/pictures/unspeakable_horror.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Suspicious that the crew is hiding something, Science Officer \[Root.GetLeaderName\] decided to mount an unauthorized solo-expedition to examine the planet's core. A video feed from the ships submarine shows what happened:

Going deep into the oceans of \[From.From.GetName\] there is only darkness, but also something... alive. Inside deep-sea caverns close to the \[From.From.GetPlanetMoon\]'s warm core there are webs of plankton-like vegetation, that spans the \[From.From.GetPlanetMoon\]'s entire crust.

While investigating the plankton \[Root.GetLeaderName\] is stricken with a seizure, only to awake hours later.

After returning to the \[Root.GetName\] the Science Officer is delusional and only speaks of horrors and haunted visions.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.4](https://www.stnewhorizons.org/ai/events/story.4.md) after 30 days
- **The leader:**
  - Gain trait: **Maniacal**

## Options (2)

1. The Science Officer probably just needs rest.
2. The Science Officer is insane. To the brig!

## Option 1 of 2: The Science Officer probably just needs rest.

Button text key: `anomaly.4049.a`

**Tooltip:** *Science Officer \[Root.GetLeaderName\] gains the Maniacal Trait.* (key `anomaly.4049.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4050](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) after 7 days
  - Set Disabled: **no**

### Triggers events

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)

## Option 2 of 2: The Science Officer is insane. To the brig!

Button text key: `anomaly.4049.b`

**Tooltip:** *Science Officer \[Root.GetLeaderName\] is permanently suspended.* (key `anomaly.4049.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - **Kill leader:**
      - Class: Scientist
      - Show Notification: **no**
  - Set Disabled: **no**

## Triggered By (1)

Events that fire this event:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`) - via option 2 ""The crew cannot be trusted. An expedition is needed!""

## Triggers (2)

Events this event fires:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`) - from option 1
- [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`) <- **this event**
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
