# Three Year Mission 1: Primitive Culture - Disaster!

- **Type:** Event
- **ID:** `STH_expedition_1.17`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.17](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Primitive Culture - Disaster! (text key `STH_expedition.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[sth_expedition_leader_1.GetName\] has uncovered a worrying sign, it appears that a dormant super volcano is on the verge of erupting. It would wipe out the entire civilisation. The prime directive strictly states that we cannot interfere with the natural development of this civilisation, however not doing so would almost certainly result in the deaths of all on the surface, and the end of this emerging people.

## Description variant 2 of 2

\[sth_expedition_leader_1.GetName\] has uncovered a worrying sign, it appears that a dormant super volcano is on the verge of erupting. It would wipe out the entire civilisation. The prime-directive strictly states that we cannot interfere with the natural development of this civilisation, however not doing so would almost certainly result in the deaths of all on the surface, and the end of this emerging people.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_1"* is set
  - Remember this as target *"sth_expedition_leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_1"* is set
  - Remember this as target *"sth_expedition_ship_1"*

## Options (3)

1. We must respect the Prime Directive.
2. We should not get involved.
3. Prepare a Rescue.

## Option 1 of 3: We must respect the Prime Directive.

Button text key: `STH_expedition.17.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Small Fixed Pergium Reward: **yes**
- **Target "sth expedition leader 1":**
  - -100 Add Experience
  - Gain trait: **Careful**

## Option 2 of 3: We should not get involved.

Button text key: `STH_expedition.17.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- Small Fixed Pergium Reward: **yes**
- **Target "sth expedition leader 1":**
  - -50 Add Experience
  - Gain trait: **Careful**

## Option 3 of 3: Prepare a Rescue.

Button text key: `STH_expedition.17.c`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 2000

### Effects

- Gain Unity -2000, Influence +100
- **Randomly choose one of:**
  - **60:**
    - Trigger event [STH_expedition_1.18](https://www.stnewhorizons.org/ai/events/STH_expedition_1.18.md) after 5 days
  - **35:**
    - Trigger event [STH_expedition_1.19](https://www.stnewhorizons.org/ai/events/STH_expedition_1.19.md) after 5 days
  - **5:**
    - Trigger event [STH_expedition_1.20](https://www.stnewhorizons.org/ai/events/STH_expedition_1.20.md) after 5 days
- **Target "sth expedition leader 1":**
  - Gain trait: **Carefree**

### Triggers events

- [Three Year Mission 1: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_1.18.md) (`STH_expedition_1.18`)
- [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_1.19.md) (`STH_expedition_1.19`)
- [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_1.20.md) (`STH_expedition_1.20`)

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.15.md) (`STH_expedition_1.15`) - via option 1 "Let's investigate."

## Triggers (3)

Events this event fires:

- [Three Year Mission 1: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_1.18.md) (`STH_expedition_1.18`) - from option 3
- [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_1.19.md) (`STH_expedition_1.19`) - from option 3
- [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_1.20.md) (`STH_expedition_1.20`) - from option 3

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md)
- depth 3: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.15.md) (`STH_expedition_1.15`)
- depth 4: [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.17.md) (`STH_expedition_1.17`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
