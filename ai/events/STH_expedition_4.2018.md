# Three Year Mission 1: Primitive Culture Saved

- **Type:** Event
- **ID:** `STH_expedition_4.2018`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2018](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2018)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Primitive Culture Saved (text key `STH_expedition.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] the mission report indicates that \[sth_expedition_leader_1.GetName\] was successful in saving the lives of all those on the planet. Who knows what impact this will have on the future as our influence has had a direct impact on the natural development of this species. Let's hope it is for the better.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_expedition.18.a`

### Effects

- Massive Fixed Unity Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - +500 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2017.md) (`STH_expedition_4.2017`) - via option 3 "Prepare a Rescue."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2015.md) (`STH_expedition_4.2015`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2015.md) (`STH_expedition_4.2015`)
- depth 1: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2016.md) (`STH_expedition_4.2016`)
- depth 1: [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2017.md) (`STH_expedition_4.2017`)
- depth 2: [Three Year Mission 1: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2018.md) (`STH_expedition_4.2018`) <- **this event**
- depth 2: [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2019.md) (`STH_expedition_4.2019`)
- depth 2: [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2020.md) (`STH_expedition_4.2020`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
