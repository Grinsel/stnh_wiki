# Dissatisfaction amongst the population of Romulus

- **Type:** Event
- **ID:** `STH_nemesis.5`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.5](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Dissatisfaction amongst the population of Romulus (text key `STH_nemesis.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulus` ([image](https://www.stnewhorizons.org/pictures/romulus.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

It appears all is not well within the Romulan Empire since the decision to grant the Reman people equal status within the Empire. One of our covert operations teams provided us with evidence that the Romulan military had to put down a small uprising against the Reman people.

It looks like the Romulan government are now back in control of the situation, but this is clearly a situation they would prefer to have avoided.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Reman population attacked](https://www.stnewhorizons.org/ai/events/STH_nemesis.4.md) (`STH_nemesis.4`) - via option 1 "Return the Remans to their proper place."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [Reman population attacked](https://www.stnewhorizons.org/ai/events/STH_nemesis.4.md) (`STH_nemesis.4`)
- depth 7: [Dissatisfaction amongst the population of Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.5.md) (`STH_nemesis.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
