# Three Year Mission 2: Primitive Culture - Disaster!

- **Type:** Event
- **ID:** `STH_expedition_2.42`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.42](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.42)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Primitive Culture - Disaster! (text key `STH_expedition.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[sth_expedition_leader_2.GetName\] has spotted an asteroid on a collision course with the planet. It appears to have been on a slow course towards the planet for many years, our predictions show that its impact would cause an extinction level event, ending all life on the surface.

The senior staff believe they might have a method to deflect the asteroid off course, in what would be a clear breach of the prime directive as well as posing a risk to the ship. We must decide what action to take.

## Description variant 2 of 2

\[sth_expedition_leader_2.GetName\] has spotted an asteroid on a collision course with the planet. It appears to have been on a slow course towards the planet for many years, our predictions show that its impact would cause an extinction level event, ending all life on the surface.

The senior staff believe they might have a method to deflect the asteroid off course, but would pose a substantial risk to the ship. We must decide what action to take.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_2"* is set
  - Remember this as target *"sth_expedition_leader_2"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_2"* is set
  - Remember this as target *"sth_expedition_ship_2"*

## Options (3)

1. We must respect the Prime Directive.
2. We can not get involved.
3. Prepare a rescue.

## Option 1 of 3: We must respect the Prime Directive.

Button text key: `STH_expedition.42.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Small Fixed Pergium Reward: **yes**
- **Target "sth expedition leader 2":**
  - -100 Add Experience
  - Gain trait: **Careful**

## Option 2 of 3: We can not get involved.

Button text key: `STH_expedition.42.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- Small Fixed Pergium Reward: **yes**
- **Target "sth expedition leader 2":**
  - -50 Add Experience
  - Gain trait: **Careful**

## Option 3 of 3: Prepare a rescue.

Button text key: `STH_expedition.42.c`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 2000

### Effects

- Gain Unity -2000, Influence +100
- **Randomly choose one of:**
  - **60:**
    - Trigger event [STH_expedition_2.43](https://www.stnewhorizons.org/ai/events/STH_expedition_2.43.md) after 5 days
  - **35:**
    - Trigger event [STH_expedition_2.44](https://www.stnewhorizons.org/ai/events/STH_expedition_2.44.md) after 5 days
  - **5:**
    - Trigger event [STH_expedition_2.45](https://www.stnewhorizons.org/ai/events/STH_expedition_2.45.md) after 5 days
- **Target "sth expedition leader 2":**
  - Gain trait: **Carefree**

### Triggers events

- [Three Year Mission 2: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_2.43.md) (`STH_expedition_2.43`)
- [Three Year Mission 2: Unable to Save Primitives](https://www.stnewhorizons.org/ai/events/STH_expedition_2.44.md) (`STH_expedition_2.44`)
- [Three Year Mission 2: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_2.45.md) (`STH_expedition_2.45`)

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 2: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_2.40.md) (`STH_expedition_2.40`) - via option 1 "Let's investigate."

## Triggers (3)

Events this event fires:

- [Three Year Mission 2: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_2.43.md) (`STH_expedition_2.43`) - from option 3
- [Three Year Mission 2: Unable to Save Primitives](https://www.stnewhorizons.org/ai/events/STH_expedition_2.44.md) (`STH_expedition_2.44`) - from option 3
- [Three Year Mission 2: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_2.45.md) (`STH_expedition_2.45`) - from option 3

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md)
- depth 5: [Three Year Mission 2: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_2.40.md) (`STH_expedition_2.40`)
- depth 6: [Three Year Mission 2: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.42.md) (`STH_expedition_2.42`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
