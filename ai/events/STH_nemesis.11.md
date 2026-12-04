# Reman forces destroyed

- **Type:** Event
- **ID:** `STH_nemesis.11`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.11](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman forces destroyed (text key `STH_nemesis.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_reman1` ([image](https://www.stnewhorizons.org/pictures/reman1.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

It seems a small rebellion that started on the planet Remus and spread to the skies above Romulus was crushed by the Romulan military. It is unclear what provoked the small band of Reman soldiers to attack the superior Romulan forces, but whilst their bravery was not in question they stood little chance against the might of the Romulan Navy.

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

- [Reman forces destroyed](https://www.stnewhorizons.org/ai/events/STH_nemesis.10.md) (`STH_nemesis.10`) - via option 1 "Peace returned to the Empire."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Reman forces destroyed](https://www.stnewhorizons.org/ai/events/STH_nemesis.10.md) (`STH_nemesis.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Reman forces destroyed](https://www.stnewhorizons.org/ai/events/STH_nemesis.10.md) (`STH_nemesis.10`)
- depth 1: [Reman forces destroyed](https://www.stnewhorizons.org/ai/events/STH_nemesis.11.md) (`STH_nemesis.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
