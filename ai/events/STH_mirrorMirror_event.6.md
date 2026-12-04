# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.6`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.6](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror6` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror6.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

The Captain and the away team from the parallel universe are escorted by a security team to the transporter room, where the transporter chief attempts to repeat the process that brought them to this universe and sent their own Captain and away team to the other. Before dematerialising, the Captain from the other universe tells the first officer from this universe that this universe is weak and ripe for conquest, and that they will crumble as all weak civilisations do.

There is a problem with the transporter, and it shorts out during the transport cycle. The transporter chief tries to recover the signal, but it's now gone forever. It is likely that both versions of Captain \[Root.GetLeaderName\] and the away team members were lost during transport.

The distraught transporter chief promises to fix the error that led to this incident taking place, but it won't bring back the Captain or lost crew members.

## Options (1)

1. A tragic end and a waste of life...

## Option 1 of 1: A tragic end and a waste of life...

Button text key: `STH_mirrorMirror_event.6.a`

### Effects

- ***Behind the scenes:***
  - **Kill leader:**
    - Class: Scientist
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`) - via option 1 "The Captain and the away team must be saved!"

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.6.md) (`STH_mirrorMirror_event.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
