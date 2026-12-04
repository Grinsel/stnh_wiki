# The Occupation must end

- **Type:** Event
- **ID:** `STH_occupation_situation.83`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.83](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.83)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** The Occupation must end (text key `STH_occupation_situation.83.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have had a concerning report in from the Prefect of Bajor, an annexed backwater resource colony outside of the badlands, the 'Bajoran Resistance', once considered to be a ragtag group of peasants and farmers has managed to unite the planet behind their movement to drive our forces from the planet, but what is more concerning is that the plight of the Bajorans is starting to reach the ears of our galactic neighbours. The Bajorans now shout with a singular message...

## Description variant 2 of 2

The Bajoran people have suffered for too long at the hands of \[bajoran_overlords.GetName\], they plunder our world, enslave our people forcing them into concentration camps or into mining camps stealing our natural resources and committing genocide in the name of enlightening our people. The resistance movement has gathered enough support an with galactic opinion now swinging against the forced occupation of Bajor, now is our time to strike back and push \[bajoran_overlords.GetName\] from our home and with the Prophets on our side to guide our way we shall be victorious.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Cardassian Bajoran Occupation Active: **yes**
    - **Any Situation:**
      - Is Situation Type: The Occupation of Bajor.
      - Situation Progress: more than 95
  - **All of:**
    - Bajoran Under Cardassian Occupation: **yes**
    - **Any Situation:**
      - Is Situation Type: The Occupation of Bajor.
      - Situation Progress: more than 95

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_overlords"* is set
  - Remember this as target *"bajoran_overlords"*
  - Set country flag *"bajoran_freedom_starts"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **Add Casus Belli:**
    - Type: Cb Occupation Subject
    - Who: Event Target:Cardassian Union
    - `days = 2000`
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_occupation_situation.87](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) after 200 days (random delay up to 90 days)
  - Trigger event [STH_occupation_situation.87](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) after 500 days (random delay up to 90 days)
  - Trigger event [STH_occupation_situation.87](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) after 800 days (random delay up to 90 days)
  - Set country flag *"bajor_freedom"*
- **Every Relation:**
  - **Where:**
    - **None of these:**
      - Country flag *"bajoran_republic"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"the_dominion"* is set
  - Trigger event [STH_occupation_situation.85](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.85.md) after 5 days

## Options (1)

1. Bajor will be free once again.

## Option 1 of 1: Bajor will be free once again.

Button text key: `STH_occupation_situation.83.a`

### Effects

- Trigger event [STH_occupation_situation.70](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.70.md) after 900 days (random delay up to 10 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Remove modifier **"Occupying another world"**
  - **The capital planet:**
    - Remove modifier **"Harvesting a world's resources"**
    - Apply modifier **"Terrorist Attacks"** for 900 days
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **Randomly choose one of:**
    - **50:**
      - Apply modifier **"Bajoran Resistance Cells"** for 4600 days
    - **50:**
      - Apply modifier **"Heavily Armed Bajoran Resistance Cells"** for 4600 days

### Triggers events

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.70.md) (`STH_occupation_situation.70`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (3)

Events this event fires:

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.70.md) (`STH_occupation_situation.70`) - from option 1
- [Trouble brewing on Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.85.md) (`STH_occupation_situation.85`) - from the event's own effects (not a specific option)
- [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)
- depth 2: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)
- depth 3: [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md)
- depth 4: [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.83.md) (`STH_occupation_situation.83`) <- **this event**

## Flags set by this event

`bajor_freedom`, `bajoran_freedom_starts`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
