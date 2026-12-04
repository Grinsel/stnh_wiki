# STH_occupation_situation.120

- **Type:** Event
- **ID:** `STH_occupation_situation.120`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.120](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set
- **For any subject where:**
  - Country flag *"bajoran_republic"* is set
  - Country flag *"bajoran_republic_resistance_movement"* is set
- **Any Situation:**
  - Is Situation Type: The Occupation of Bajor.
  - Has Situation Flag: Situation Bajoran Occupation Resistance

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **20:**
    - Trigger event [STH_occupation_situation.121](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.121.md) after 5 days (random delay up to 2 days)
  - **15:**
    - Trigger event [STH_occupation_situation.122](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.122.md) after 5 days (random delay up to 2 days)
  - **20:**
    - Trigger event [STH_occupation_situation.123](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.123.md) after 5 days (random delay up to 2 days)
  - **20:**
    - Trigger event [STH_occupation_situation.124](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.124.md) after 5 days (random delay up to 2 days)
  - **25:**
  - **3:**
    - Sth Bajoran Occupation Add Progress 1: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (4)

Events this event fires:

- [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.121.md) (`STH_occupation_situation.121`) - from the event's own effects (not a specific option)
- [Cardassian Citizens Killed](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.122.md) (`STH_occupation_situation.122`) - from the event's own effects (not a specific option)
- [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.123.md) (`STH_occupation_situation.123`) - from the event's own effects (not a specific option)
- [Transport Vanishes](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.124.md) (`STH_occupation_situation.124`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)
- depth 2: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)
- depth 3: [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md)
- depth 4: [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.121.md) (`STH_occupation_situation.121`)
- depth 5: [`STH_occupation_situation.120`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.120.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
