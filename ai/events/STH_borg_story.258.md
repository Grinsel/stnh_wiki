# Target Boarded Our Vessel

- **Type:** Event
- **ID:** `STH_borg_story.258`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.258](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.258)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Target Boarded Our Vessel (text key `STH_borg_story.258.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgFutureDrone2` ([image](https://www.stnewhorizons.org/pictures/borgFutureDrone2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Unexpected action. Target drone initiated internal transport sequence. Drone now aboard \[This.GetName\]. Error. Drone refuses interlink connection. Prediction: Hostile action imminent. Activate tactical drones. Intercept target. Assimilate.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Inform target: \\"You will be assimilated. Resistance is futile.\\"

## Option 1 of 1: Inform target: \\"You will be assimilated. Resistance is futile.\\"

Button text key: `STH_borg_story.258.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_borg_story.259](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) after 1 days
    - **10:**
      - Trigger event [STH_borg_story.260](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) after 1 days
      - **Modifier:**
        - `factor = 3`
        - Has Hp Percentage: fewer than 0.9

### Triggers events

- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

## Triggered By (1)

Events that fire this event:

- [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`) - via option 1 "Adapt to target shield modulation. Reacquire tractor lock.", option 2 "Adapt to target weapons. Neutralize threat."

## Triggers (2)

Events this event fires:

- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`) - from option 1
- [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`)
- depth 1: [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`)
- depth 2: [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`)
- depth 2: [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`) <- **this event**
- depth 3: [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- depth 3: [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
