# STH_the_royale.1

- **Type:** Event
- **ID:** `STH_the_royale.1`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.1](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Source file:** `STH_anomaly_the_royale.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Has Established Contact: Event Target:United Earth OR Has Established Contact: Event Target:Terran Empire OR Has Established Contact: Event Target:United Federation Of Planets OR Is Earth Or Ufp Story Empire:
- **Then do:**
  - Trigger event [STH_the_royale.2](https://www.stnewhorizons.org/ai/events/STH_the_royale.2.md)
- **Otherwise:**
  - Trigger event [STH_the_royale.11](https://www.stnewhorizons.org/ai/events/STH_the_royale.11.md)

## Triggers (2)

Events this event fires:

- [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.2.md) (`STH_the_royale.2`) - from the event's own effects (not a specific option)
- [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.11.md) (`STH_the_royale.11`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md) <- **this event**
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.11.md) (`STH_the_royale.11`)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.2.md) (`STH_the_royale.2`)
- depth 2: [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.12.md) (`STH_the_royale.12`)
- depth 2: [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.3.md) (`STH_the_royale.3`)
- depth 3: [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.13.md) (`STH_the_royale.13`)
- depth 3: [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.4.md) (`STH_the_royale.4`)
- depth 4: [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.14.md) (`STH_the_royale.14`)
- depth 4: [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.5.md) (`STH_the_royale.5`)
- depth 5: [Foreign investors](https://www.stnewhorizons.org/ai/events/STH_the_royale.15.md) (`STH_the_royale.15`)
- depth 5: [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.18.md) (`STH_the_royale.18`)
- depth 5: [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.19.md) (`STH_the_royale.19`)
- depth 5: [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.10.md) (`STH_the_royale.10`)
- depth 5: [Foreign investors](https://www.stnewhorizons.org/ai/events/STH_the_royale.6.md) (`STH_the_royale.6`)
- depth 5: [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.9.md) (`STH_the_royale.9`)
- depth 6: [Big winners!](https://www.stnewhorizons.org/ai/events/STH_the_royale.16.md) (`STH_the_royale.16`)
- depth 6: [Big winners!](https://www.stnewhorizons.org/ai/events/STH_the_royale.7.md) (`STH_the_royale.7`)
- depth 7: [Time to leave](https://www.stnewhorizons.org/ai/events/STH_the_royale.17.md) (`STH_the_royale.17`)
- depth 7: [Time to leave](https://www.stnewhorizons.org/ai/events/STH_the_royale.8.md) (`STH_the_royale.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
