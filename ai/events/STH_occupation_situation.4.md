# Resources low on Cardassia

- **Type:** Event
- **ID:** `STH_occupation_situation.4`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.4](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Resources low on Cardassia (text key `STH_occupation_situation.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

For too long now our people have looked out across the stars to the blue world of Bajor and the rich resources that in unfairly holds, the recent poor harvests on Cardassia Prime have led to a number of food shortages and discontent amongst the population. Military command believe the solution to our problems can be resolved with the help of the abundances of riches that Bajor holds. Annexing Bajor and bringing them into the Cardassian Union will provide us with the raw materials we need to sustain our way of life and provide the backwater Bajorans with a more evolved means of existence.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"cardassian_bajoran_occupation_started"* is set
  - Country flag *"cardassian_bajoran_occupation_finished"* is set
  - Country flag *"cardassian_bajoran_occupation_rejected"* is set
  - Country flag *"bajor_freedom"* is set
- Target "cardassian union" exists
- Target "bajoran republic" exists
- **All of:**
  - Is Tng Era: **no**
  - Years passed: at least 100
- **For any neighboring country where:**
  - Country flag *"bajoran_republic"* is set
  - Is Member World: **no**
  - Owned planets: 1
  - Relative power: \[{"who":"event_target:cardassian_union"},{"category":"fleet"},{"value":{"\<=":"equivalent"}}\]
- Country flag *"cardassian_union"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Set country flag *"bajor_occupation_country"*
  - Remember this globally as target *"bajor_occupation_country"*
- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Bajor
  - **The planet:**
    - Set Carrier Flag: Bajor Occupation Planet
  - Remember this globally as target *"bajor_occupation_planet"*

## Options (3)

1. Target Bajor.
2. Not right now.
3. Leave Bajor alone.

## Option 1 of 3: Target Bajor.

Button text key: `STH_cardassian_story.200.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Trigger event [STH_occupation_situation.5](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) after 14 days (random delay up to 7 days)
- Set country flag *"cardassian_bajoran_occupation_started"*
- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [STH_occupation_situation.10](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`)
- [Cardassia wishes to annex Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md) (`STH_occupation_situation.10`)

### Flags set

`cardassian_bajoran_occupation_started`

## Option 2 of 3: Not right now.

Button text key: `STH_cardassian_story.200.b`

### Effects

- Set country flag *"cardassian_bajoran_occupation_rejected"* (2000 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x5)** if Is at war

### Flags set

`cardassian_bajoran_occupation_rejected`

## Option 3 of 3: Leave Bajor alone.

Button text key: `STH_cardassian_story.200.c`

### Effects

- Gain Influence +50, Unity +10
- Set country flag *"cardassian_bajoran_occupation_rejected"*

### Flags set

`cardassian_bajoran_occupation_rejected`

## Triggered By (1)

Events that fire this event:

- [Starvation strikes Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1.md) (`STH_occupation_situation.1`) - via option 1 "We must look outside Cardassia for resources."

## Triggers (2)

Events this event fires:

- [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`) - from option 1
- [Cardassia wishes to annex Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md) (`STH_occupation_situation.10`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Starvation strikes Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1.md) (`STH_occupation_situation.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Starvation strikes Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1.md) (`STH_occupation_situation.1`)
- depth 1: [Resources low on Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.4.md) (`STH_occupation_situation.4`) <- **this event**
- depth 2: [Cardassia wishes to annex Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md) (`STH_occupation_situation.10`)
- depth 2: [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`)

## Flags set by this event

`bajor_occupation_country`, `cardassian_bajoran_occupation_rejected`, `cardassian_bajoran_occupation_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
