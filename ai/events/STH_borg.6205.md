# Ship lost to the Borg Collective

- **Type:** Event
- **ID:** `STH_borg.6205`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6205](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Ship lost to the Borg Collective (text key `STH_borg.6205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip1` ([image](https://www.stnewhorizons.org/pictures/assimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The last transmission from the \[borg_invaded_ship.GetName\] indicated that the Borg had control over 90% of the ship, including navigation and the ships engines. We must presume that the crew have been either killed or have suffered a worse fate. The ship has powered up its engines and disappeared leaving only a transwarp signature heading deep into Borg territory where the Borg will complete the assimilation of our ship.

## Options (1)

1. The ship is lost.

## Option 1 of 1: The ship is lost.

Button text key: `STH_borg.6205.a`

### Effects

- Medium Fixed Crew Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_borg.6208`](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md)
- depth 1: [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`)
- depth 2: [Assimilation target destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.6006.md) (`STH_borg.6006`)
- depth 2: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6203.md) (`STH_borg.6203`)
- depth 2: [Ship repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.6206.md) (`STH_borg.6206`)
- depth 2: [Assimilation target lost](https://www.stnewhorizons.org/ai/events/STH_borg.6207.md) (`STH_borg.6207`)
- depth 2: [`STH_borg.6208`](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md)
- depth 3: [Ship lost to the Borg Collective](https://www.stnewhorizons.org/ai/events/STH_borg.6205.md) (`STH_borg.6205`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
