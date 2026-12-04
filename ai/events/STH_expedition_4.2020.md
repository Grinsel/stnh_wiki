# Three Year Mission 1: Crew lost

- **Type:** Event
- **ID:** `STH_expedition_4.2020`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2020](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Crew lost (text key `STH_expedition.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_deadOfficer` ([image](https://www.stnewhorizons.org/pictures/deadOfficer.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am sorry to report that our expedition has come to an early end.

The first officer has reported back that the Captain and senior members of the crew were killed in action attempting to save the lives of a primitive culture on a planet on the far edges of known space. It appears the rescue went wrong, and as a result we have ordered the crew home. The ship will be mothballed whilst a full internal investigation takes place.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_3"* is set
  - Remember this as target *"sth_expedition_ship_3"*

## Options (1)

1. A tragic situation.

## Option 1 of 1: A tragic situation.

Button text key: `STH_expedition.45.a`

### Effects

- Gain Unity -50, Influence -100
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_hero_fleet"* is set
  - Remove fleet flag *"sth_expedition_hero_fleet"*
  - Set Event Locked: **no**
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Flagship Expedition: To Boldly Go
  - Abort Situation: This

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
- depth 2: [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2019.md) (`STH_expedition_4.2019`)
- depth 2: [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2020.md) (`STH_expedition_4.2020`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
