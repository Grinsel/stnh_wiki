# Three Year Mission 1: Unable to save primitive culture

- **Type:** Event
- **ID:** `STH_expedition_1.19`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.19](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Unable to save primitive culture (text key `STH_expedition.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_expedition_events_1.txt`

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

- Large Fixed Unity Reward: **yes**
- **Target "sth expedition leader 1":**
  - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.17.md) (`STH_expedition_1.17`) - via option 3 "Prepare a Rescue."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md)
- depth 3: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.15.md) (`STH_expedition_1.15`)
- depth 4: [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.17.md) (`STH_expedition_1.17`)
- depth 5: [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_1.19.md) (`STH_expedition_1.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
