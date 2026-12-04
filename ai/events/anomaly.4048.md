# Echoes from the Deep

- **Type:** Event
- **ID:** `anomaly.4048`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4048](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4048)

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

Science Officer \[Root.GetLeaderName\] quickly synthesizes a poison that should react well with the creature's interconnected form and spread like wildfire.

After releasing the poison the crew stare in horror as they bear witness to an unprecedented event. \[From.From.From.GetName\]'s core temperature spirals out of control which causes the oceans to boil. The creature's gargantuan body also releases toxins into the atmosphere. The plankton entity must have been vital in the regulation of the \[From.From.From.GetPlanetMoon\]'s unstable center, as well as developed toxic defense mechanisms in order to protect itself.

The \[From.From.From.GetPlanetMoon\] becomes completely toxic in a matter of hours.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - **The source's source:**
    - Change Pc: Class N (Hot Reducing)
    - Reset Planet: **yes**

## Options (1)

1. ...

## Option 1 of 1: ...

Button text key: `anomaly.4048.a`

**Tooltip:** *Your Empire gains the Negative Media Coverage modifier. The Planet Class of \[From.From.From.GetName\] changes to Toxic. Adds the Hostile Environment modifier to \[From.From.From.GetName\]. Adds resources to \[From.From.From.GetName\]: +4* (key `anomaly.4048.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - **The source's source:**
      - Add deposit: **Ancient Ruins**

## Triggered By (1)

Events that fire this event:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`) - via option 2 "We could poison the ocean to kill it."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`) <- **this event**
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
