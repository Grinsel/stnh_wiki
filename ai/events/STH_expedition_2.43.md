# Three Year Mission 2: Primitive Culture Saved

- **Type:** Event
- **ID:** `STH_expedition_2.43`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.43](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Primitive Culture Saved (text key `STH_expedition.43.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] the mission report indicates that \[sth_expedition_leader_2.GetName\] was successful in saving the lives of all those on the planet. Who knows what impact this will have on the future as our influence has had a direct impact on the natural development of this species. Let's hope it is for the better.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. Excellent!

## Option 1 of 1: Excellent!

Button text key: `STH_expedition.43.a`

### Effects

- Massive Fixed Unity Reward: **yes**
- **Target "sth expedition leader 2":**
  - +1000 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 2: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.42.md) (`STH_expedition_2.42`) - via option 3 "Prepare a rescue."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md)
- depth 5: [Three Year Mission 2: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_2.40.md) (`STH_expedition_2.40`)
- depth 6: [Three Year Mission 2: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.42.md) (`STH_expedition_2.42`)
- depth 7: [Three Year Mission 2: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_2.43.md) (`STH_expedition_2.43`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
