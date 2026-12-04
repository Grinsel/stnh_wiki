# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.7`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror7` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror7.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

The other universe version of Captain \[Root.GetLeaderName\] and the away team members are to be transferred to a secure facility, where they will be held indefinitely.

They are too dangerous to be allowed to go free, as it is feared they could find a way to return to their brutal universe and return with reinforcements.

Whilst it is a tragic loss that we cannot return the Captain and away team from this universe, the information that we will gain from their counterparts from the other universe will no doubt be of great value. We will also work to ensure that the accident is not repeated by improving transporter procedures.

## Options (1)

1. An unfortunate ending for all involved...

## Option 1 of 1: An unfortunate ending for all involved...

Button text key: `STH_mirrorMirror_event.7.a`

### Effects

- ***Behind the scenes:***
  - **Kill leader:**
    - Class: Scientist
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`) - via option 2 "The risks are too great..."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.7.md) (`STH_mirrorMirror_event.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
