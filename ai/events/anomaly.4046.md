# Echoes from the Deep

- **Type:** Event
- **ID:** `anomaly.4046`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4046](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4046)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Echoes from the Deep (text key `anomaly.4045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_unspeakable_horror` ([image](https://www.stnewhorizons.org/pictures/unspeakable_horror.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

After doing some adjustments to the ship scanners, the crew of \[Root.GetName\] and Science Officer \[Root.GetLeaderName\], although exhausted and on edge, have made a startling discovery. Close to the core of \[From.From.GetName\] is a plankton-like lifeform that stretches across the entire \[From.From.GetPlanetMoon\], living in a shared consciousness with vast psionic abilities.

The lifeform is able to survive under both extreme pressures and temperatures. It can even expand itself at rapid rates. It seem to either be hibernating or... hiding, as if it knew it was being watched.

A lifeform this vast in size and versatile seems technically immortal. However it does not seem like it would hinder us to colonize the \[From.From.GetPlanetMoon\], but it might have a negative influence on the population.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.4](https://www.stnewhorizons.org/ai/events/story.4.md) after 30 days
- **The source's source:**
  - Add deposit: **Ancient One**
  - Apply modifier **"Hostile Environment"** for -1 days
- **The owner:**
  - **If the following is true:**
    - Has active modifier **Extremely Negative Media Coverage**
  - **Then do:**
    - Remove modifier **"Extremely Negative Media Coverage"**
    - Apply modifier **"Extremely Negative Media Coverage"** for 7200 days
  - **If the following is true:**
    - Has active modifier **Very Negative Media Coverage**
  - **Then do:**
    - Remove modifier **"Very Negative Media Coverage"**
    - Apply modifier **"Extremely Negative Media Coverage"** for 7200 days
  - **If the following is true:**
    - Has active modifier **Negative Media Coverage**
  - **Then do:**
    - Remove modifier **"Negative Media Coverage"**
    - Apply modifier **"Very Negative Media Coverage"** for 7200 days
  - **If the following is true:**
    - **None of these:**
      - Has active modifier **Extremely Positive Media Coverage**
      - Has active modifier **Very Positive Media Coverage**
      - Has active modifier **Positive Media Coverage**
      - Has active modifier **Negative Media Coverage**
      - Has active modifier **Very Negative Media Coverage**
      - Has active modifier **Extremely Negative Media Coverage**
  - **Then do:**
    - Apply modifier **"Negative Media Coverage"** for 7200 days
  - **If the following is true:**
    - Has active modifier **Positive Media Coverage**
  - **Then do:**
    - Remove modifier **"Positive Media Coverage"**
  - **If the following is true:**
    - Has active modifier **Very Positive Media Coverage**
  - **Then do:**
    - Remove modifier **"Very Positive Media Coverage"**
    - Apply modifier **"Positive Media Coverage"** for 7200 days
  - **If the following is true:**
    - Has active modifier **Extremely Positive Media Coverage**
  - **Then do:**
    - Remove modifier **"Extremely Positive Media Coverage"**
    - Apply modifier **"Very Positive Media Coverage"** for 7200 days

## Options (3)

1. We should try and contact it.
2. We could poison the ocean to kill it.
3. Better to leave it alone.

## Option 1 of 3: We should try and contact it.

Button text key: `anomaly.4046.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4047](https://www.stnewhorizons.org/ai/events/anomaly.4047.md)
- ***Behind the scenes:***
  - **The source's source:**
    - Remove modifier **"Hostile Environment"**

### Triggers events

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)

## Option 2 of 3: We could poison the ocean to kill it.

Button text key: `anomaly.4046.b`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Remove deposit: **Ancient One**
  - Trigger event [anomaly.4048](https://www.stnewhorizons.org/ai/events/anomaly.4048.md)

### Triggers events

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)

## Option 3 of 3: Better to leave it alone.

Button text key: `anomaly.4046.c`

**Tooltip:** *Your Empire gains the Negative Media Coverage modifier. Adds the Hostile Environment modifier to \[From.From.GetName\].* (key `anomaly.4046.c.tooltip_new`)

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Add deposit: **Ancient One**

## Triggered By (1)

Events that fire this event:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`) - via option 1 "Calibrate the scanners and look closer to the core!"

## Triggers (3)

Events this event fires:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`) - from option 1
- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`) - from option 2
- [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`) <- **this event**
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
