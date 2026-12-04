# Bajoran population pacified

- **Type:** Event
- **ID:** `STH_occupation_situation.130`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.130](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.130)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Bajoran population pacified (text key `STH_occupation_situation.130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Following months of work by Cardassian negotiators, diplomats and select interventions by the Obsidian Order, the Bajoran people have been pacified and their leadership has been persuaded to follow Cardassian rule. We can now truly consider Bajor a loyal servant of the \[Root.GetName\].

## Trigger Conditions

The event can only fire if:

- Bajoran Occupation Canon Release Window: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_overlords"* is set
  - Remove country flag *"bajoran_overlords"*

## Options (1)

1. For Cardassia.

## Option 1 of 1: For Cardassia.

Button text key: `STH_occupation_situation.130.a`

### Effects

- Gain Influence +100, Food +500
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Remove country flag *"bajoran_republic_resistance_movement"*
  - Rename to **"Bajoran Occupational Government"**
  - Remove modifier **"Bajoran Resistance"**
  - Apply modifier **"Puppet State"** for -1 days
  - Sth Bajoran Occupation Abort: **yes**
  - **The capital planet:**
    - Remove modifier **"Bajoran Resistance Cells"**
    - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
    - **The planet:**
      - Remove planet flag *"bajoran_resistance"*

## Triggered By (2)

Events that fire this event:

- [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`) - via option 2 "We must crush the resistance."
- [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`) - via option 1 "Punish the Bajoran people.", option 2 "Attempt to root out the terrorists."

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
