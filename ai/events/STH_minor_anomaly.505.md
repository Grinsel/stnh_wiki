# Scarred by Chaos

- **Type:** Event
- **ID:** `STH_minor_anomaly.505`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.505](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.505)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Scarred by Chaos (text key `STH_minor_anomaly.505.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_IME1` ([image](https://www.stnewhorizons.org/pictures/IME1.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

As maddened crew were about to breach the laboratory, scientist \[Root.GetLeaderName\] finally managed to get a cure into the ventillation system. The parasites have left the survivors' brains with stroke-like effects. While the ship's hull can be easily repaired, scientist \[Root.GetLeaderName\] has lost many of the skills they possessed. The one bit of good news is that the recovering science officer believes the undamaged sensor logs on the derelict could be used to trace its origin.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source (3rd level):**
  - Remember this as target *"derelict_ship_location"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The leader:**
  - -2 Add Skill
- +25 Reduce Hp Percent
- ***Behind the scenes:***
  - **The source (3rd level):**
    - Destroy Ambient Object: This
  - **Enable special project:**
    - Name: Determine Derelict Ship Origin
    - Owner: Root
    - Location: This
  - **The fleet:**
    - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`) - via option 1 "Investigate a cure."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`)
- depth 1: [Chaos Clothed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) (`STH_minor_anomaly.503`)
- depth 1: [Severed Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.504.md) (`STH_minor_anomaly.504`)
- depth 1: [Scarred by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.505.md) (`STH_minor_anomaly.505`) <- **this event**
- depth 1: [Consumed by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.506.md) (`STH_minor_anomaly.506`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
