# Three Year Mission 1: Unable to save primitive culture

- **Type:** Event
- **ID:** `STH_expedition_4.2019`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2019](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2019)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Unable to save primitive culture (text key `STH_expedition.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Despite the best efforts by all involved, the team were unable to evacuate the colony as the volcano erupted ahead of schedule and wiped out the settlement.

Unfortunately none of the natives survived the eruption and ensuing ecological damage. It is time to move on.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. At least we tried.

## Option 1 of 1: At least we tried.

Button text key: `STH_expedition.19.a`

### Effects

- Tiny Fixed Unity Reward: **yes**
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
- depth 2: [Three Year Mission 1: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2018.md) (`STH_expedition_4.2018`)
- depth 2: [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2019.md) (`STH_expedition_4.2019`) <- **this event**
- depth 2: [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2020.md) (`STH_expedition_4.2020`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
