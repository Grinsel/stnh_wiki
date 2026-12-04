# Military Operation Complete

- **Type:** Event
- **ID:** `STH_tomed.10`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.10](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Military Operation Complete (text key `STH_tomed.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterpriseB` ([image](https://www.stnewhorizons.org/pictures/enterpriseB.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

\[ufp_tomed_military_leader.GetName\] has reported in from their mission to reinforce our borders along the boundary with the Romulan Star Empire.

The additional fleets are in position and are preparing to take a defensive stance, should Romulus attempt to cross into our territory.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - Remember this globally as target *"ufp_tomed_military_leader"*

## Options (1)

1. We are moving into a dangerous situation.

## Option 1 of 1: We are moving into a dangerous situation.

Button text key: `STH_tomed.10.a`

### Effects

- **The fleet:**
  - **The leader:**
    - +150 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_tomed.11](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) after 2 days

### Triggers events

- [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)

## Triggers (1)

Events this event fires:

- [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [Military Operation Complete](https://www.stnewhorizons.org/ai/events/STH_tomed.10.md) (`STH_tomed.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
