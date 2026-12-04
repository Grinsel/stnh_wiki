# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.14`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.14](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.14)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror5` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror5.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

The Captain and the away team from the parallel universe are escorted by the Executive Officer to the transporter room, where they attempt to repeat the process that brought them to this universe and sent their own Captain and away team to the other.

Before dematerialising, the Captain from the other universe tells the first officer from this universe that the \[Root.Owner.GetName\] is destined to fall apart and be conquered themselves if they do not embrace peaceful ways.

Captain \[Root.GetLeaderName\] and the away team from this universe materialize on the transporter pad, looking very relieved to be back.

They return with stories of a peaceful version of the \[Root.GetName\], where they did not fit in and were quickly apprehended and incarcerated.

Despite the experience, the Executive Officer now begins to believe that the Captain from the other universe had a point, and that maybe their future lies down a more peaceful path...

## Options (1)

1. In every revolution there is one person...

## Option 1 of 1: In every revolution there is one person...

Button text key: `STH_mirrorMirror_event.14.a`

### Effects

- **The leader:**
  - +1000 Add Experience

## Triggered By (1)

Events that fire this event:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.11.md) (`STH_mirrorMirror_event.11`) - via option 1 "Find out more about parallel universe..."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md) (`STH_mirrorMirror_event.10`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.11.md) (`STH_mirrorMirror_event.11`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.14.md) (`STH_mirrorMirror_event.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
