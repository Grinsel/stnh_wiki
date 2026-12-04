# STH_war.9971

- **Type:** Event
- **ID:** `STH_war.9971`
- **Listed in:** [Events > STH_war](groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.9971](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.9971)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_mirror_invasion.90](STH_mirror_invasion.90.md)
- Trigger event [STH_klingon_mechanics.161](STH_klingon_mechanics.161.md)
- Trigger event [STH_war.999](STH_war.999.md)
- Trigger event [STH_occupation_situation.7](STH_occupation_situation.7.md)
- Trigger event [STH_occupation_situation.101](STH_occupation_situation.101.md)
- Trigger event [STH_dominion_story.318](STH_dominion_story.318.md)
- Trigger event [STH_dominion_story.319](STH_dominion_story.319.md)
- Trigger event [STH_undine_story.24](STH_undine_story.24.md)
- Trigger event [STH_undine_mechanics.5000](STH_undine_mechanics.5000.md)
- Trigger event [STH_borg_story.10](STH_borg_story.10.md)
- Trigger event [STH_confederacy_flavour.1](STH_confederacy_flavour.1.md)
- Trigger event [STH_klingon_houses.3051](STH_klingon_houses.3051.md)
- Trigger event [STH_borg.5000](STH_borg.5000.md)
- Trigger event [STH_onaction.6750](STH_onaction.6750.md)

## Triggered By (1)

Events that fire this event:

- [`STH_war.994`](STH_war.994.md) - via its own effects (not a specific option)

## Triggers (14)

Events this event fires:

- [`STH_borg.5000`](STH_borg.5000.md) - from the event's own effects (not a specific option)
- [`STH_borg_story.10`](STH_borg_story.10.md) - from the event's own effects (not a specific option)
- [`STH_confederacy_flavour.1`](STH_confederacy_flavour.1.md) - from the event's own effects (not a specific option)
- [`STH_dominion_story.318`](STH_dominion_story.318.md) - from the event's own effects (not a specific option)
- [`STH_dominion_story.319`](STH_dominion_story.319.md) - from the event's own effects (not a specific option)
- [`STH_klingon_houses.3051`](STH_klingon_houses.3051.md) - from the event's own effects (not a specific option)
- [`STH_klingon_mechanics.161`](STH_klingon_mechanics.161.md) - from the event's own effects (not a specific option)
- [Broken Mirror](STH_mirror_invasion.90.md) (`STH_mirror_invasion.90`) - from the event's own effects (not a specific option)
- [Bajor belongs to us](STH_occupation_situation.7.md) (`STH_occupation_situation.7`) - from the event's own effects (not a specific option)
- [The Occupation of Bajor is over](STH_occupation_situation.101.md) (`STH_occupation_situation.101`) - from the event's own effects (not a specific option)
- [`STH_onaction.6750`](STH_onaction.6750.md) - from the event's own effects (not a specific option)
- [`STH_undine_mechanics.5000`](STH_undine_mechanics.5000.md) - from the event's own effects (not a specific option)
- [Victory](STH_undine_story.24.md) (`STH_undine_story.24`) - from the event's own effects (not a specific option)
- [`STH_war.999`](STH_war.999.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](STH_war.9971.md) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
