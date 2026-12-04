# Echoes from the Deep

- **Type:** Event
- **ID:** `anomaly.4052`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4052](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4052)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Echoes from the Deep (text key `anomaly.4045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_ocean` ([image](https://www.stnewhorizons.org/pictures/ocean_planet.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

After working day and night in order to find the reason behind the echo, the crew of \[Root.GetName\] have found an interesting lifeform living underneath the surface of \[From.From.GetName\]. Previously we could not detect it due to its amazing ability to live so close to the \[From.From.GetPlanetMoon\]'s core, throwing off our systems analytics.

Scans show it to be a type of aquatic arthropod early in its evolution, but what is most surprising is the fact that it is able to reproduce by repurposing dead matter from other lifeforms into offspring.

This information will surely help our scientists to develop new pharmaceuticals! However, news of how we treated our personnel will surely spread and displease the general populace.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.4](https://www.stnewhorizons.org/ai/events/story.4.md) after 30 days
- **The owner:**
  - Apply modifier **"Pharmaceutical Innovation"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Extremely Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Extremely Negative Media Coverage"**
    - Apply modifier **"Extremely Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Very Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Very Negative Media Coverage"**
    - Apply modifier **"Extremely Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Negative Media Coverage"**
    - Apply modifier **"Very Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - **None of these:**
      - Has active modifier **Extremely Positive Media Coverage**
      - Has active modifier **Very Positive Media Coverage**
      - Has active modifier **Positive Media Coverage**
      - Has active modifier **Negative Media Coverage**
      - Has active modifier **Very Negative Media Coverage**
      - Has active modifier **Extremely Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Apply modifier **"Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Positive Media Coverage"**
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Very Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Very Positive Media Coverage"**
    - Apply modifier **"Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Extremely Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Extremely Positive Media Coverage"**
    - Apply modifier **"Very Positive Media Coverage"** for 7200 days

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

**Tooltip:** *Your Empire gains the Pharmaceutical Innovation and Negative Media Coverage modifiers.* (key `anomaly.4052.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - **The source's source:**
      - Add deposit: **Ancient Ruins**

## Triggered By (1)

Events that fire this event:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`) - via option 4 "We cannot rest until we get to the bottom of this!"

## Triggers (1)

Events this event fires:

- [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`) <- **this event**
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
