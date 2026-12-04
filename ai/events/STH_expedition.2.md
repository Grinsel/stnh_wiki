# Send a ship to prepare

- **Type:** Event
- **ID:** `STH_expedition.2`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.2](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Send a ship to prepare (text key `STH_expedition.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

Command has identified a new three year mission, now is the time to send a ship and captain to the designated Starbase to pick up supplies and required equipment.

The selected ship and leader will be unavailable for the duration of the three years, but will be provided with a unique opportunity to gain experience, rare bonuses and rewards for their service.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_expedition_delay"* (360 days)
- **Random Owned Starbase:**
  - Remember this as target *"sth_expedition_start"*

## Options (11)

1. Send a Scientist.
2. Reject mission.
3. Send a Hero (Level I).
4. Send a Hero (Level II).
5. Send a Hero (Level III).
6. Send a Security Officer (Level I).
7. Send a Security Officer (Level II).
8. Send an Engineering Officer (Level II).
9. Send an Engineering Officer (Level III).
10. Send a Legendary Leader.
11. End all Expeditions.

## Option 1 of 11: Send a Scientist.

Button text key: `STH_expedition.2.a`

### Effects

- **Enable special project:**
  - Name: A new 3 year mission awaits
  - Location: Event Target:Sth Expedition Start

## Option 2 of 11: Reject mission.

Button text key: `STH_expedition.2.b`

### Effects

- Set country flag *"sth_expedition_reject"* (360 days)

### Flags set

`sth_expedition_reject`

## Option 3 of 11: Send a Hero (Level I).

Button text key: `STH_expedition.2.c`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Stnh Commander: **yes**
  - Has trait **Hero**

### Effects

- **Enable special project:**
  - Name: The start of a new 3 year mission awaits
  - Location: Event Target:Sth Expedition Start

## Option 4 of 11: Send a Hero (Level II).

Button text key: `STH_expedition.2.f`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Stnh Commander: **yes**
  - Has trait **Elite Admiral**

### Effects

- **Enable special project:**
  - Name: The start of a new 3 year mission awaits
  - Location: Event Target:Sth Expedition Start

## Option 5 of 11: Send a Hero (Level III).

Button text key: `STH_expedition.2.g`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Stnh Commander: **yes**
  - Has trait **Legendary Admiral**

### Effects

- **Enable special project:**
  - Name: A new 3 year mission awaits our military hero
  - Location: Event Target:Sth Expedition Start

## Option 6 of 11: Send a Security Officer (Level I).

Button text key: `STH_expedition.2.d`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Stnh Commander: **yes**
  - Has trait **Security Officer**

### Effects

- **Enable special project:**
  - Name: The start of a new 3 year mission awaits
  - Location: Event Target:Sth Expedition Start

## Option 7 of 11: Send a Security Officer (Level II).

Button text key: `STH_expedition.2.h`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Stnh Commander: **yes**
  - Has trait **Security Chief**

### Effects

- **Enable special project:**
  - Name: The start of a new 3 year mission awaits
  - Location: Event Target:Sth Expedition Start

## Option 8 of 11: Send an Engineering Officer (Level II).

Button text key: `STH_expedition.2.e`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Stnh Commander: **yes**
  - Has trait **Miracle Worker**

### Effects

- **Enable special project:**
  - Name: The start of a new 3 year mission awaits
  - Location: Event Target:Sth Expedition Start

## Option 9 of 11: Send an Engineering Officer (Level III).

Button text key: `STH_expedition.2.i`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Stnh Commander: **yes**
  - Has trait **Heroic Engineer**

### Effects

- **Enable special project:**
  - Name: The start of a new 3 year mission awaits
  - Location: Event Target:Sth Expedition Start

## Option 10 of 11: Send a Legendary Leader.

Button text key: `STH_expedition.2.J`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader Class: Legendary Leader

### Effects

- **Enable special project:**
  - Name: The start of a new 3 year mission awaits
  - Location: Event Target:Sth Expedition Start

## Option 11 of 11: End all Expeditions.

Button text key: `STH_expedition.4.f`

**Tooltip:** *All expeditions that are active will return home within the year.* (key `STH_expedition.4.f.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Any one of:**
    - **Any Situation:**
      - Is Situation Type: Expedition: To Boldly Go
    - **Any Situation:**
      - Is Situation Type: Expedition: To Boldly Go
    - **Any Situation:**
      - Is Situation Type: Expedition: To Boldly Go

### Effects

- **The owner:**
  - Trigger event [STH_expedition.5001](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) after 360 days

### Triggers events

- [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`)

## Triggered By (2)

Events that fire this event:

- [A new 3 year mission awaits](https://www.stnewhorizons.org/ai/events/STH_expedition.1.md) (`STH_expedition.1`) - via option 1 "Boldly go."
- [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2000.md) (`STH_expedition_4.2000`) - via option 5 "Flagships are not suitable for these missions."

## Triggers (1)

Events this event fires:

- [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`) - from option 11

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md)
- depth 1: [A new 3 year mission awaits](https://www.stnewhorizons.org/ai/events/STH_expedition.1.md) (`STH_expedition.1`)
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`) <- **this event**
- depth 3: [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`)
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2000.md) (`STH_expedition_4.2000`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.1001.md) (`STH_expedition.1001`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.4.md) (`STH_expedition.4`)
- depth 4: [`STH_expedition.5000`](https://www.stnewhorizons.org/ai/events/STH_expedition.5000.md)

## Flags set by this event

`sth_expedition_delay`, `sth_expedition_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
