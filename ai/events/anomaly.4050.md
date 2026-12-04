# Echoes from the Deep

- **Type:** Event
- **ID:** `anomaly.4050`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4050](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4050)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Echoes from the Deep (text key `anomaly.4045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_psionics` ([image](https://www.stnewhorizons.org/pictures/psionics.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

It has been a week since the incident on \[From.From.From.GetName\] when the crew of the \[Root.GetName\] are disturbed by a loud scream. Science Officer \[Root.GetLeaderName\] is yelling, running through the halls of the ship, going on about inexplicable pains.

The crew brings the poor scientist to the sickbay and after heavy sedation and a thorough examination concludes that \[Root.GetLeaderName\]'s brain has changed.

After further tests the team startlingly realizes that their leader is now capable of telekinesis and communicating with others via telepathy. \[Root.GetLeaderName\] is going to get healthy, after some rest.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The leader:**
    - Gain trait: **Expertise: Psionics**
    - +100 Add Experience

## Options (2)

1. Glad to have you back.
2. Control yourself, Science Officer. Or else.

## Option 1 of 2: Glad to have you back.

Button text key: `anomaly.4050.a`

**Tooltip:** *Science Officer \[Root.GetLeaderName\] gains the Psionics Expertise and Xeno Relations Expertise Traits.* (key `anomaly.4050.a.tooltip`)

## Option 2 of 2: Control yourself, Science Officer. Or else.

Button text key: `anomaly.4050.b`

**Tooltip:** *Science Officer \[Root.GetLeaderName\] gains the Psionics Expertise and Xeno Relations Expertise Traits.* (key `anomaly.4050.a.tooltip`)

## Triggered By (1)

Events that fire this event:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`) - via option 1 "The Science Officer probably just needs rest."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`) <- **this event**
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
