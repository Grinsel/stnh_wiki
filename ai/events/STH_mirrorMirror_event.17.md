# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.17`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.17](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.17)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror5` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror5.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

The Executive Officer decides that it would be too dangerous to let Captain \[Root.GetLeaderName\] and the away team live. Pretending to lead them to the transporter room, they are instead brought to the nearest airlock.

However the Captain and the away team manage to escape this trap and make it to the transporter room and return to their universe. This universe's Captain \[Root.GetLeaderName\] and the away team appear in their place.

They arrive with stories of a peaceful version of the \[Root.GetName\], where they did not fit in and were quickly apprehended and incarcerated. Both Captain \[Root.GetLeaderName\] and the Executive Officer of the \[Root.GetName\] believe that the ideas of the other universe are dangerous and should not be allowed to take hold here.

## Options (1)

1. Long live the \[Root.Owner.GetName\]!

## Option 1 of 1: Long live the \[Root.Owner.GetName\]!

Button text key: `STH_mirrorMirror_event.17.a`

### Effects

- **The leader:**
  - +1000 Add Experience

## Triggered By (1)

Events that fire this event:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.11.md) (`STH_mirrorMirror_event.11`) - via option 2 "Put an end to this charade!"

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md) (`STH_mirrorMirror_event.10`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.11.md) (`STH_mirrorMirror_event.11`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.17.md) (`STH_mirrorMirror_event.17`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
