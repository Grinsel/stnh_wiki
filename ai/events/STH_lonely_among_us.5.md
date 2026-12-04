# Belay that order!

- **Type:** Event
- **ID:** `STH_lonely_among_us.5`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.5](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** Belay that order! (text key `STH_lonely_among_us.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_secondChances3` ([image](https://www.stnewhorizons.org/pictures/secondChances3.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

With the obvious risks associated with the energy nebula, as one crew member is already dead during the initial scan, \[Root.GetLeaderName\] orders the ship to leave the area. While the crew is plotting a new course sudden energy discharges are observed in the ship systems, briefly hitting even some of the bridge interfaces. However no faults in the ships systems are detected afterwards or further injuries among the crew reported and it seems the discharges disappeared as quickly as they first appeared.

With the sudden energy discharges ending and the ship systems being fully functional \[Root.GetName\] is just about to head on its new course when \[Root.GetLeaderName\] suddenly belays the order and insists on moving the ship instead closer to the nebula in case the first scan missed something. These new orders seem to be completely at odds with \[Root.GetLeaderName\]'s initial orders and also disregard the earlier safety concerns of continuing the scanning operation.

## Options (1)

1. This seems very out of character for \[Root.GetLeaderName\].

## Option 1 of 1: This seems very out of character for \[Root.GetLeaderName\].

Button text key: `STH_lonely_among_us.5.a`

### Effects

- Trigger event [STH_lonely_among_us.6](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) after 3 days

### Triggers events

- [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`)

## Triggered By (1)

Events that fire this event:

- [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`) - via option 2 "Leave the area."

## Triggers (1)

Events this event fires:

- [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`)
- depth 1: [Additional scan complete](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) (`STH_lonely_among_us.4`)
- depth 1: [Belay that order!](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) (`STH_lonely_among_us.5`) <- **this event**
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`)
- depth 3: [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`)
- depth 3: [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`)
- depth 4: [`STH_lonely_among_us.10`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md)
- depth 4: [`STH_lonely_among_us.9`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
