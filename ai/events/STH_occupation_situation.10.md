# Cardassia wishes to annex Bajor

- **Type:** Event
- **ID:** `STH_occupation_situation.10`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.10](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Cardassia wishes to annex Bajor (text key `STH_occupation_situation.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The Cardassian Union has made its intentions clear, they convert the resources from the planet Bajor and they are prepared to take them by force.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"cardassian_union"* is set
- Is not an Assimilator

## Options (2)

1. Condemn this action.
2. Support this action.

## Option 1 of 2: Condemn this action.

Button text key: `STH_occupation_situation.10.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Apply opinion modifier *"opinion_medium_boost"* towards PREV
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Apply opinion modifier *"opinion_insult"* towards PREV

## Option 2 of 2: Support this action.

Button text key: `STH_occupation_situation.10.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Apply opinion modifier *"opinion_insult"* towards PREV
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Apply opinion modifier *"opinion_medium_boost"* towards PREV

## Triggered By (2)

Events that fire this event:

- [Resources low on Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.4.md) (`STH_occupation_situation.4`) - via option 1 "Target Bajor."
- [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`) - via option 2 "Bajor will never submit to Cardassia."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Starvation strikes Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1.md) (`STH_occupation_situation.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Starvation strikes Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1.md) (`STH_occupation_situation.1`)
- depth 1: [Resources low on Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.4.md) (`STH_occupation_situation.4`)
- depth 2: [Cardassia wishes to annex Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md) (`STH_occupation_situation.10`) <- **this event**
- depth 2: [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
