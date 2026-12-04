# Our ship has crashed

- **Type:** Event
- **ID:** `STH_gravity.3`
- **Listed in:** [Events > STH_gravity](https://www.stnewhorizons.org/ai/events/groups/sth-gravity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gravity&selectedEvent=STH_gravity.3](https://www.stnewhorizons.org/events.html?namespace=STH_gravity&selectedEvent=STH_gravity.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gravity` (faction: generic, category: anomaly, 6 events)
- **Title:** Our ship has crashed (text key `STH_gravity.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gravity2` ([image](https://www.stnewhorizons.org/pictures/gravity2.webp))
- **Source file:** `STH_anomaly_gravity.txt`

## Description

Arriving at the scene of the unusual readings all of sudden a massive gravity well appears seemingly out of nowhere, and despite of \[Root.GetName\] crew's best efforts the ship is sucked in while having just enough time to send a distress call out.

The distress call states that an entire solar system with 3 uninhabitable planets were detected on the other side of the gravity well existing in a subspace pocket. It is estimated that the crew of \[Root.GetName\] has enough rations to last for a year, assuming that the ship survived the entry into the well.

Should we start a rescue mission for the lost crew and \[gravity_leader.GetName\]?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remember this as target *"gravity_leader"*
      - Exile leader as: gravity_anomaly_leader
- Destroy Ship: THIS

## Options (2)

1. Start a rescue mission.
2. We can\`t spare the resources for it.

## Option 1 of 2: Start a rescue mission.

Button text key: `STH_gravity.3.a`

### Effects

- **Enable special project:**
  - Name: Rescue mission for our crashed crew
  - Owner: Root
  - Location: FROM

## Option 2 of 2: We can\`t spare the resources for it.

Button text key: `STH_gravity.3.b`

## Triggered By (1)

Events that fire this event:

- [`STH_gravity.1`](https://www.stnewhorizons.org/ai/events/STH_gravity.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_gravity.1`](https://www.stnewhorizons.org/ai/events/STH_gravity.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gravity.1`](https://www.stnewhorizons.org/ai/events/STH_gravity.1.md)
- depth 1: [Crashed ships detected](https://www.stnewhorizons.org/ai/events/STH_gravity.2.md) (`STH_gravity.2`)
- depth 1: [Our ship has crashed](https://www.stnewhorizons.org/ai/events/STH_gravity.3.md) (`STH_gravity.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
