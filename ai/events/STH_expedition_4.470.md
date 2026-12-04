# Flagship 3-Year Mission Year 2: Primitive Culture

- **Type:** Event
- **ID:** `STH_expedition_4.470`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.470](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.470)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Primitive Culture (text key `STH_expedition.470.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_deadOfficer` ([image](https://www.stnewhorizons.org/pictures/deadOfficer.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am sorry to report that our expedition has come to an early end, the first officer has reported back that the Captain and senior members of the crew were killed in action attempting to save the lives of a primitive culture on a planet on the far edges of known space. It appears the rescue went badly wrong, as a result we have ordered the crew home and the ship will be mothballed whilst a full internal investigation takes place.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (1)

1. A tragic situation.

## Option 1 of 1: A tragic situation.

Button text key: `STH_expedition.470.a`

### Effects

- Gain Unity +10, Influence -40
- Remove country flag *"sth_expedition_flag_ongoing"*
- Remove country flag *"STH_expedition_flag_year_1"*
- Remove country flag *"STH_expedition_flag_year_2"*
- Remove country flag *"STH_expedition_flag_year_3"*
- **Target "sth expedition hero Leader 1":**
  - Remove leader flag *"sth_expedition_hero_Leader_1"*
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_flagship"* is set
  - Set Event Locked: **no**
  - **Set Location:**
    - **Target:** owner.capital_scope
    - +300 Distance
    - +100 Angle
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Flagship Expedition: To Boldly Go
  - Abort Situation: This

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.467.md) (`STH_expedition_4.467`) - via option 3 "Prepare a rescue."

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)
- depth 7: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.465.md) (`STH_expedition_4.465`)
- depth 8: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.467.md) (`STH_expedition_4.467`)
- depth 9: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.470.md) (`STH_expedition_4.470`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
