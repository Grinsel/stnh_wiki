# Three Year Mission 1: Ancient Civilisation - Weapons!

- **Type:** Event
- **ID:** `STH_expedition_4.2013`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2013](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Ancient Civilisation - Weapons! (text key `STH_expedition.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Our survey teams have uncovered the remains of the vast arrays of weapons, presumably used in the destruction of the planet, as two sides engaged in a deadly civil war that appeared to leave no survivors.

Whilst consider ancient and quite primitive by our standards, these weapons have a unique biological component that could still provide deadly against our foes.

We have two options, keep these deadly and unethical weapons or break them down to their core components so that they can never be used to harm again.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (3)

1. Take the weapons for research.
2. Destroy the weapons.
3. Destroy the weapons.

## Option 1 of 3: Take the weapons for research.

Button text key: `STH_expedition.13.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
- **The owner:**
  - Medium Fixed Influence Cost: **yes**

## Option 2 of 3: Destroy the weapons.

Button text key: `STH_expedition.13.b`

### Effects

- **The owner:**
  - Gain Physics Research +150, Influence +150

## Option 3 of 3: Destroy the weapons.

Button text key: `STH_expedition.13.b`

### Effects

- **The owner:**
  - Gain Physics Research +50, Influence +250

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2011.md) (`STH_expedition_4.2011`) - via option 1 "Begin the investigation."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2011.md) (`STH_expedition_4.2011`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2011.md) (`STH_expedition_4.2011`)
- depth 1: [Three Year Mission 1: Ancient Civilisation - Research found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2012.md) (`STH_expedition_4.2012`)
- depth 1: [Three Year Mission 1: Ancient Civilisation - Weapons!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2013.md) (`STH_expedition_4.2013`) <- **this event**
- depth 1: [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2014.md) (`STH_expedition_4.2014`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
