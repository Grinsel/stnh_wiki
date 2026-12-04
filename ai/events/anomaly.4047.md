# Echoes from the Deep

- **Type:** Event
- **ID:** `anomaly.4047`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4047](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4047)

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

After trying several methods of contact without an answer the team decides to try sonar pings. The sound waves cause a massive reaction in the being and every crew member falls to their knees, struck with vivid visions.

This seems to be the creatures' main form of communication. It depicts its homeworld, where it lies alone near the core basking in the warmth of the \[From.From.From.GetPlanetMoon\], thriving in the darkness. Then it shows our people, standing on the surface, thriving in the sunshine.

## Options (1)

1. We gladly accept this invitation.

## Option 1 of 1: We gladly accept this invitation.

Button text key: `anomaly.4047.a`

**Tooltip:** *Your Empire gains the Negative Media Coverage modifier.* (key `anomaly.4047.a.tooltip_new`)

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - **The source's source:**
      - Add deposit: **Ancient One**

## Triggered By (1)

Events that fire this event:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`) - via option 1 "We should try and contact it."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`) <- **this event**
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
