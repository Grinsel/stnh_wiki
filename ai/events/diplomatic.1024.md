# Incoming Transmission

- **Type:** Event
- **ID:** `diplomatic.1024`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1024](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1024)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `diplomatic_events_2.txt`

## Description

The \[From.GetName\] deeply regrets any misunderstandings our ongoing military exercises in the \[exercise_system.GetName\] system might have caused.

These naval drills were planned well in advance, and the location was chosen at random by our commanders. In no way should this be construed as some kind of threat or provocation directed at the \[Root.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply opinion modifier *"opinion_maneuvers_conciliatory"* towards The source
- **The source:**
  - Apply opinion modifier *"opinion_maneuvers_conciliatory"* towards The root scope

## Options (1)

1. Is this yet another \[From.GetSpeciesName\] ruse?

## Option 1 of 1: Is this yet another \[From.GetSpeciesName\] ruse?

Button text key: `diplomatic.1024.a`

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`) - via option 3 "Our diplomats will smooth things over."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md)
- depth 1: [Fleet Maneuvers: Collisions](https://www.stnewhorizons.org/ai/events/diplomatic.1011.md) (`diplomatic.1011`)
- depth 1: [Fleet Maneuvers: Ships Lost](https://www.stnewhorizons.org/ai/events/diplomatic.1012.md) (`diplomatic.1012`)
- depth 1: [Fleet Maneuvers: Promising Officer](https://www.stnewhorizons.org/ai/events/diplomatic.1013.md) (`diplomatic.1013`)
- depth 1: [Fleet Maneuvers: Public Interest](https://www.stnewhorizons.org/ai/events/diplomatic.1014.md) (`diplomatic.1014`)
- depth 1: [Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) (`diplomatic.1020`)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) (`diplomatic.1022`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) (`diplomatic.1023`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) (`diplomatic.1024`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
