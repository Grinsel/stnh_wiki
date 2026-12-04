# Flagship 3-Year Mission Year 2: Primitive Culture

- **Type:** Event
- **ID:** `STH_expedition_4.467`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.467](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.467)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Primitive Culture (text key `STH_expedition.467.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[sth_expedition_Leader_flag.GetName\] has uncovered a worrying sign, it appears that a recent undersea earthquake has sent a massive tsunami towards the settlement, It would wipe out the entire colony. The prime-directive strictly states that we cannot interfere with the natural development of this civilisation, however not doing so would almost certainly result in the deaths of all in the colony and end this civilisation.

## Description variant 2 of 2

\[sth_expedition_Leader_flag.GetName\] has uncovered a worrying sign, it appears that a recent undersea earthquake has sent a massive tsunami towards the settlement, It would wipe out the entire colony. Our leadership has stated that we cannot interfere with the natural development of this civilisation, however not doing so would almost certainly result in the deaths of all in the colony and end this civilisation, what decision should be made.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (3)

1. We must respect the Prime Directive.
2. We should not get involved.
3. Prepare a rescue.

## Option 1 of 3: We must respect the Prime Directive.

Button text key: `STH_expedition.467.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Small Fixed Pergium Reward: **yes**
- **Target "sth expedition hero Leader 1":**
  - -500 Add Experience
  - Gain trait: **Careful**

## Option 2 of 3: We should not get involved.

Button text key: `STH_expedition.467.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- Small Fixed Pergium Reward: **yes**
- **Target "sth expedition hero Leader 1":**
  - -500 Add Experience
  - Gain trait: **Careful**

## Option 3 of 3: Prepare a rescue.

Button text key: `STH_expedition.467.c`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 100

### Effects

- Gain Unity -100, Influence +100
- **Randomly choose one of:**
  - **60:**
    - Trigger event [STH_expedition_4.468](https://www.stnewhorizons.org/ai/events/STH_expedition_4.468.md) after 5 days
  - **35:**
    - Trigger event [STH_expedition_4.469](https://www.stnewhorizons.org/ai/events/STH_expedition_4.469.md) after 5 days
  - **5:**
    - Trigger event [STH_expedition_4.470](https://www.stnewhorizons.org/ai/events/STH_expedition_4.470.md) after 5 days
- **Target "sth expedition hero Leader 1":**
  - Gain trait: **Carefree**

### Triggers events

- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.468.md) (`STH_expedition_4.468`)
- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.469.md) (`STH_expedition_4.469`)
- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.470.md) (`STH_expedition_4.470`)

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.465.md) (`STH_expedition_4.465`) - via option 1 "Let's investigate."

## Triggers (3)

Events this event fires:

- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.468.md) (`STH_expedition_4.468`) - from option 3
- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.469.md) (`STH_expedition_4.469`) - from option 3
- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.470.md) (`STH_expedition_4.470`) - from option 3

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)
- depth 7: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.465.md) (`STH_expedition_4.465`)
- depth 8: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.467.md) (`STH_expedition_4.467`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
