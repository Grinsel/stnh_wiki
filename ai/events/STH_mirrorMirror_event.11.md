# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.11`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.11](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror8` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror8.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

After having Captain \[Root.GetLeaderName\] followed, the Executive Officer learns that the Captain and the away team are not from this universe and are imposters from a parallel dimension. They are secretly trying to get back to where they came from, but the Executive Officer believes they may attempt to come back afterwards with reinforcements to impose their twisted ideology on the people of the \[Root.Owner.GetName\].

After ambushing the Captain and the away team, the Executive Officer sustains a serious injury. However Captain \[Root.GetLeaderName\] refuses to let the Executive Officer die and attempts to revive them at the expense of missing the opportunity to get back to their own universe.

When the Executive Officer regains consciousness, he presses the Captain and the away team for further details of their universe, and why they would sacrifice their attempt to get home for the life of someone who was going to stop them by any means necessary...

## Options (2)

1. Find out more about parallel universe...
2. Put an end to this charade!

## Option 1 of 2: Find out more about parallel universe...

Button text key: `STH_mirrorMirror_event.11.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_mirrorMirror_event.14](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.14.md) after 2 days
    - **50:**
      - Trigger event [STH_mirrorMirror_event.15](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.15.md) after 2 days

### Triggers events

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.14.md) (`STH_mirrorMirror_event.14`)
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.15.md) (`STH_mirrorMirror_event.15`)

## Option 2 of 2: Put an end to this charade!

Button text key: `STH_mirrorMirror_event.11.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_mirrorMirror_event.16](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.16.md) after 2 days
    - **50:**
      - Trigger event [STH_mirrorMirror_event.17](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.17.md) after 2 days

### Triggers events

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.16.md) (`STH_mirrorMirror_event.16`)
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.17.md) (`STH_mirrorMirror_event.17`)

## Triggered By (3)

Events that fire this event:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md) (`STH_mirrorMirror_event.10`) - via option 1 "Have the Captain followed."
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.12.md) (`STH_mirrorMirror_event.12`) - via option 1 "Follow the Captain and the away team."
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.13.md) (`STH_mirrorMirror_event.13`) - via option 1 "Follow the Captain and the away team."

## Triggers (4)

Events this event fires:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.14.md) (`STH_mirrorMirror_event.14`) - from option 1
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.15.md) (`STH_mirrorMirror_event.15`) - from option 1
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.16.md) (`STH_mirrorMirror_event.16`) - from option 2
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.17.md) (`STH_mirrorMirror_event.17`) - from option 2

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md) (`STH_mirrorMirror_event.10`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.11.md) (`STH_mirrorMirror_event.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
