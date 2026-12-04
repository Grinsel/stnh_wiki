# Three Year Mission 1: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_4.2010`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2010](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Planet Survey (text key `STH_expedition.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cargoBay` ([image](https://www.stnewhorizons.org/pictures/cargoBay.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Our survey has uncovered rich veins of minerals and other rare resources scattered across the planet's surface. With no sentient lifeforms on the planet, we are free to claim the resources for ourselves. Time to deploy the mining equipment and fill our cargo bays.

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

1. Deploy the mining operation.

## Option 1 of 1: Deploy the mining operation.

Button text key: `STH_expedition.10.a`

### Effects

- **Randomly choose one of:**
  - **25:**
    - Massive Plus Fixed Alloys Reward: **yes**
  - **25:**
    - Massive Fixed Minerals Reward: **yes**
  - **25:**
    - Medium Fixed Pergium Reward: **yes**
  - **25:**
    - Small Fixed Boronite Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2008.md) (`STH_expedition_4.2008`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2008.md) (`STH_expedition_4.2008`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2008.md) (`STH_expedition_4.2008`)
- depth 1: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2009.md) (`STH_expedition_4.2009`)
- depth 1: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2010.md) (`STH_expedition_4.2010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
