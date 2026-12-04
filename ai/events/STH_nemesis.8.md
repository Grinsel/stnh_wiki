# Reman's back down

- **Type:** Event
- **ID:** `STH_nemesis.8`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.8](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman's back down (text key `STH_nemesis.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_reman2` ([image](https://www.stnewhorizons.org/pictures/reman2.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The meer threat of an attack from our mighty warbirds has sent those cowardly vermin back to that black hell hole of a planet where they belong and they will think twice before returning to the senate with such ludicrous ideas.

## Description variant 2 of 2

As expected those vile cowards crumbled at the thought of a confrontation with our military, we shall insist that their working conditions are tightened over the next few months to ensure they are reminded that there are consequences for threatening the Empire.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"reman_uprising_country_1"* is set
  - Destroy country: yes

## Options (1)

1. The talk of freedom is over.

## Option 1 of 1: The talk of freedom is over.

Button text key: `STH_nemesis.8.a`

### Effects

- Gain Influence +150, Unity +50, Dilithium +300

## Triggered By (1)

Events that fire this event:

- [A demand from the Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.7.md) (`STH_nemesis.7`) - via option 1 "Demand?! Suffer the wrath of a Romulan disruptor.", option 2 "Return to work Reman or your people will suffer."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`)
- depth 7: [A demand from the Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.7.md) (`STH_nemesis.7`)
- depth 8: [Reman's back down](https://www.stnewhorizons.org/ai/events/STH_nemesis.8.md) (`STH_nemesis.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
