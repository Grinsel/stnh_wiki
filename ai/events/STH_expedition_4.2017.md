# Three Year Mission 1: Primitive Culture - Disaster!

- **Type:** Event
- **ID:** `STH_expedition_4.2017`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2017](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2017)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Primitive Culture - Disaster! (text key `STH_expedition.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[sth_expedition_leader_1.GetName\] has uncovered a worrying sign, it appears that a dormant super volcano is on the verge of erupting. It would wipe out the entire civilisation. The prime directive strictly states that we cannot interfere with the natural development of this civilisation, however not doing so would almost certainly result in the deaths of all on the surface, and the end of this emerging people.

## Description variant 2 of 2

\[sth_expedition_leader_1.GetName\] has uncovered a worrying sign, it appears that a dormant super volcano is on the verge of erupting. It would wipe out the entire civilisation. The prime-directive strictly states that we cannot interfere with the natural development of this civilisation, however not doing so would almost certainly result in the deaths of all on the surface, and the end of this emerging people.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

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
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - +250 Add Experience
  - Gain trait: **Careful**

## Option 2 of 3: We should not get involved.

Button text key: `STH_expedition.17.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- Small Fixed Pergium Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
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
    - Trigger event [STH_expedition_4.2018](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2018.md) after 5 days
  - **35:**
    - Trigger event [STH_expedition_4.2019](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2019.md) after 5 days
  - **5:**
    - Trigger event [STH_expedition_4.2020](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2020.md) after 5 days
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - +150 Add Experience
  - Gain trait: **Carefree**

### Triggers events

- [Three Year Mission 1: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2018.md) (`STH_expedition_4.2018`)
- [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2019.md) (`STH_expedition_4.2019`)
- [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2020.md) (`STH_expedition_4.2020`)

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2015.md) (`STH_expedition_4.2015`) - via option 1 "Let's investigate."

## Triggers (3)

Events this event fires:

- [Three Year Mission 1: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2018.md) (`STH_expedition_4.2018`) - from option 3
- [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2019.md) (`STH_expedition_4.2019`) - from option 3
- [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2020.md) (`STH_expedition_4.2020`) - from option 3

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2015.md) (`STH_expedition_4.2015`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2015.md) (`STH_expedition_4.2015`)
- depth 1: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2016.md) (`STH_expedition_4.2016`)
- depth 1: [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2017.md) (`STH_expedition_4.2017`) <- **this event**
- depth 2: [Three Year Mission 1: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2018.md) (`STH_expedition_4.2018`)
- depth 2: [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2019.md) (`STH_expedition_4.2019`)
- depth 2: [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2020.md) (`STH_expedition_4.2020`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
