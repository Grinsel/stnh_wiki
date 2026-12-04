# Three Year Mission 3: Primitive Culture - Disaster!

- **Type:** Event
- **ID:** `STH_expedition_3.73`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.73](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.73)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: Primitive Culture - Disaster! (text key `STH_expedition.73.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSkinOfEvil2` ([image](https://www.stnewhorizons.org/pictures/theSkinOfEvil2.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

\[sth_expedition_leader_3.GetName\] has uncovered a worrying sign, it appears that a dormant super volcano is on the verge of erupting.

It would wipe out the entire civilisation. The Prime Directive strictly states that we cannot interfere with the natural development of this civilisation, however not doing so would almost certainly result in the deaths of all on the surface, and the end of this emerging people.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_3"* is set
  - Remember this as target *"sth_expedition_leader_3"*
  - +100 Add Experience
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_3"* is set
  - Remember this as target *"sth_expedition_ship_3"*

## Options (2)

1. We should not get involved.
2. Prepare a rescue.

## Option 1 of 2: We should not get involved.

Button text key: `STH_expedition.73.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 200

### Effects

- Gain Influence -200, Pergium +100

## Option 2 of 2: Prepare a rescue.

Button text key: `STH_expedition.73.b`

### Effects

- Gain Influence +200, Minerals -50, Energy Credits -100
- **Randomly choose one of:**
  - **60:**
    - Trigger event [STH_expedition_3.74](https://www.stnewhorizons.org/ai/events/STH_expedition_3.74.md) after 5 days
  - **35:**
    - Trigger event [STH_expedition_3.75](https://www.stnewhorizons.org/ai/events/STH_expedition_3.75.md) after 5 days
  - **5:**
    - Trigger event [STH_expedition_3.76](https://www.stnewhorizons.org/ai/events/STH_expedition_3.76.md) after 5 days

### Triggers events

- [Three Year Mission 3: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_3.74.md) (`STH_expedition_3.74`)
- [Three Year Mission 3: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_3.75.md) (`STH_expedition_3.75`)
- [Three Year Mission 3: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_3.76.md) (`STH_expedition_3.76`)

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.71.md) (`STH_expedition_3.71`) - via option 1 "Let's investigate."

## Triggers (3)

Events this event fires:

- [Three Year Mission 3: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_3.74.md) (`STH_expedition_3.74`) - from option 2
- [Three Year Mission 3: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_3.75.md) (`STH_expedition_3.75`) - from option 2
- [Three Year Mission 3: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_3.76.md) (`STH_expedition_3.76`) - from option 2

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.61`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.61.md)
- depth 5: [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.71.md) (`STH_expedition_3.71`)
- depth 6: [Three Year Mission 3: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_3.73.md) (`STH_expedition_3.73`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
