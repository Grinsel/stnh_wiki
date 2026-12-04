# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.2`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror2` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror2.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

The ship's doctor has run a complete medical examination of Captain \[Root.GetLeaderName\] and the away team. As far as the doctor can tell, there's nothing wrong with any of them and no explanation can be provided to explain their violent behaviour. The Executive Officer has the Captain and the away team confined to the brig until they can determine the cause of their change in behaviour and how it can be resolved.

Captain \[Root.GetLeaderName\] eventually confides in the Executive Officer that they are not from this universe, and they have transposed places with their opposites here. The Captain had ordered the away team to keep up the pretense until they could determine a way to return to their own universe, but the differences between the two universes made that impossible.

The transporter chief believes that there may be a way to return the away team to their own universe, and hopefully recover their own Captain and away team in the process. However there is the chance that the approach may fail, and they would end up losing both away teams.

## Options (2)

1. The Captain and the away team must be saved!
2. The risks are too great...

## Option 1 of 2: The Captain and the away team must be saved!

Button text key: `STH_mirrorMirror_event.2.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_mirrorMirror_event.5](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.5.md) after 2 days
    - **50:**
      - Trigger event [STH_mirrorMirror_event.6](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.6.md) after 2 days

### Triggers events

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.5.md) (`STH_mirrorMirror_event.5`)
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.6.md) (`STH_mirrorMirror_event.6`)

## Option 2 of 2: The risks are too great...

Button text key: `STH_mirrorMirror_event.2.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_mirrorMirror_event.7](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.7.md) after 2 days
    - **50:**
      - Trigger event [STH_mirrorMirror_event.8](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.8.md) after 2 days

### Triggers events

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.7.md) (`STH_mirrorMirror_event.7`)
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.8.md) (`STH_mirrorMirror_event.8`)

## Triggered By (3)

Events that fire this event:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`) - via option 1 "Force the Captain and away team to go to sickbay."
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.3.md) (`STH_mirrorMirror_event.3`) - via option 1 "Order the medical examination."
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.4.md) (`STH_mirrorMirror_event.4`) - via option 1 "Order the medical examination."

## Triggers (4)

Events this event fires:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.5.md) (`STH_mirrorMirror_event.5`) - from option 1
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.6.md) (`STH_mirrorMirror_event.6`) - from option 1
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.7.md) (`STH_mirrorMirror_event.7`) - from option 2
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.8.md) (`STH_mirrorMirror_event.8`) - from option 2

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
