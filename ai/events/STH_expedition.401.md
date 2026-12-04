# Send a ship to prepare

- **Type:** Event
- **ID:** `STH_expedition.401`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.401](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.401)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Send a ship to prepare (text key `STH_expedition.401.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

Command has identified a new three year mission. Now is the time to send the Flagship and one of our heroes to the designated Starbase to pick up supplies and required equipment.

The Flagship and leader will be locked and unavailable for the duration of the three years, but will be provided with a unique opportunity to gain experience, rare bonuses and rewards for their service.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_expedition_flag_delay"* (360 days)
- **Random Owned Starbase:**
  - Remember this as target *"sth_expedition_flag_start"*

## Options (5)

1. Send a Hero (Level I).
2. Send a Hero (Level II).
3. Send a Hero (Level III).
4. Send a Legendary Leader.
5. Reject mission.

## Option 1 of 5: Send a Hero (Level I).

Button text key: `STH_expedition.401.a`

### Requires

The option can only be picked if:

- **For any owned leader where:**
  - Leader Class: Scientist
  - Has trait **Hero**

### Effects

- **Enable special project:**
  - Name: A new 3 year mission awaits our Flagship
  - Location: Event Target:Sth Expedition Flag Start

## Option 2 of 5: Send a Hero (Level II).

Button text key: `STH_expedition.401.b`

### Requires

The option can only be picked if:

- **For any owned leader where:**
  - Leader Class: Scientist
  - Has trait **Elite Admiral**

### Effects

- **Enable special project:**
  - Name: A new 3 year mission awaits our Flagship
  - Location: Event Target:Sth Expedition Flag Start

## Option 3 of 5: Send a Hero (Level III).

Button text key: `STH_expedition.401.c`

### Requires

The option can only be picked if:

- **For any owned leader where:**
  - Leader Class: Scientist
  - Has trait **Legendary Admiral**

### Effects

- **Enable special project:**
  - Name: A new 3 year mission awaits our Flagship
  - Location: Event Target:Sth Expedition Flag Start

## Option 4 of 5: Send a Legendary Leader.

Button text key: `STH_expedition.401.e`

### Requires

The option can only be picked if:

- **For any owned leader where:**
  - Leader Class: Legendary Leader

### Effects

- **Enable special project:**
  - Name: The start of a new 3 year mission awaits
  - Location: Event Target:Sth Expedition Flag Start
- **Enable special project:**
  - Name: The start of a new 3 year mission awaits
  - Location: Event Target:Sth Expedition Flag Start

## Option 5 of 5: Reject mission.

Button text key: `STH_expedition.401.d`

### Effects

- Set country flag *"sth_expedition_flag_reject"* (360 days)

### Flags set

`sth_expedition_flag_reject`

## Triggered By (2)

Events that fire this event:

- [A new 3 year mission awaits our Flagship](https://www.stnewhorizons.org/ai/events/STH_expedition.400.md) (`STH_expedition.400`) - via option 1 "Boldly go."
- [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.403.md) (`STH_expedition.403`) - via option 3 "Warning: You can only send a Flagship."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_expedition.399`](https://www.stnewhorizons.org/ai/events/STH_expedition.399.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.399`](https://www.stnewhorizons.org/ai/events/STH_expedition.399.md)
- depth 1: [A new 3 year mission awaits our Flagship](https://www.stnewhorizons.org/ai/events/STH_expedition.400.md) (`STH_expedition.400`)
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) (`STH_expedition.401`) <- **this event**
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.403.md) (`STH_expedition.403`)

## Flags set by this event

`sth_expedition_flag_delay`, `sth_expedition_flag_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
