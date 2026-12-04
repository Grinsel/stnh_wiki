# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.5`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror5` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror5.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

The Captain and the away team from the parallel universe are escorted by a security team to the transporter room, where the transporter chief attempts to repeat the process that brought them to this universe and sent their own Captain and away team to the other. Before dematerialising, the Captain from the other universe tells the first officer from this universe that this universe is weak and ripe for conquest, and that they will crumble as all weak civilisations do.

Captain \[Root.GetLeaderName\] and the away team from this universe materialize on the transporter pad, looking very relieved to be back.

They return with horror stories of a twisted and barbaric version of the \[Root.GetFleetName\], where torture and violence is used to control and murder is the normal way to ascend ranks. The Captain later confides in the Executive Officer that in the other universe there was another version of them, and that the Captain hoped that a departing speech given to the Executive Officer of that universe may have a lasting effect.

## Options (1)

1. It's good to have Captain back!

## Option 1 of 1: It's good to have Captain back!

Button text key: `STH_mirrorMirror_event.5.a`

### Effects

- **The leader:**
  - +1000 Add Experience

## Triggered By (1)

Events that fire this event:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`) - via option 1 "The Captain and the away team must be saved!"

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.5.md) (`STH_mirrorMirror_event.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
