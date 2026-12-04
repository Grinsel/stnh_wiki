# Crashed ships detected

- **Type:** Event
- **ID:** `STH_gravity.2`
- **Listed in:** [Events > STH_gravity](https://www.stnewhorizons.org/ai/events/groups/sth-gravity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gravity&selectedEvent=STH_gravity.2](https://www.stnewhorizons.org/events.html?namespace=STH_gravity&selectedEvent=STH_gravity.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gravity` (faction: generic, category: anomaly, 6 events)
- **Title:** Crashed ships detected (text key `STH_gravity.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gravity1` ([image](https://www.stnewhorizons.org/pictures/gravity1.webp))
- **Source file:** `STH_anomaly_gravity.txt`

## Description

Arriving at the scene all of sudden a gravity well opens up directly below the \[Root.GetName\] pulling the ship violently towards it. By quickly venting plasma from the engines while at the same time increasing power to the impulse engines \[Root.GetName\] narrowly avoids getting sucked into the well.

After escaping the pull of the gravity well \[Root.GetName\]'s sensors are able to detect a planet located in a pocket of subspace inside the gravity well. Sending a probe in to further explore the planet it is discovered that on its surface there are several alien vessels that most likely fell victim to the well and crashed there. However no life signs are detected coming from the vessels.

We could explore the option of trying to lift the crashed alien ships up from the surface of the planet and exploit their resources and possible new technologies.

## Options (2)

1. Let's explore lifting them.
2. We should leave the dead in peace.

## Option 1 of 2: Let's explore lifting them.

Button text key: `STH_gravity.2.a`

### Effects

- **Enable special project:**
  - Name: Crashed alien ships in gravity well
  - Owner: Root
  - Location: FROM

## Option 2 of 2: We should leave the dead in peace.

Button text key: `STH_gravity.2.b`

### Effects

- **The owner:**
  - Small Scaling Unity Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_gravity.1`](https://www.stnewhorizons.org/ai/events/STH_gravity.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_gravity.1`](https://www.stnewhorizons.org/ai/events/STH_gravity.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gravity.1`](https://www.stnewhorizons.org/ai/events/STH_gravity.1.md)
- depth 1: [Crashed ships detected](https://www.stnewhorizons.org/ai/events/STH_gravity.2.md) (`STH_gravity.2`) <- **this event**
- depth 1: [Our ship has crashed](https://www.stnewhorizons.org/ai/events/STH_gravity.3.md) (`STH_gravity.3`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
