# Liberation of Gallitep

- **Type:** Event
- **ID:** `STH_occupation_situation.49`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.49](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.49)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Liberation of Gallitep (text key `STH_occupation_situation.49.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Events at Gallitep can be told in many ways, for the Bajorans it was an act of Freedom, for the Cardassians an act of terrorism... But what is known is that a small Resistance Cell was able to infiltrate and tear down one of the most brutal camps on the planet.

A clear message that the Bajoran people will no longer taking the occupation lying down.

## Trigger Conditions

The event can only fire if:

- Country flag *"bajoran_republic"* is set
- Bajoran Under Cardassian Occupation: **yes**
- Bajoran Occupation Delayed Event Can Fire: **yes**

## Options (1)

1. A free Bajor!

## Option 1 of 1: A free Bajor!

Button text key: `STH_occupation_situation.49.a`

### Effects

- **Randomly choose one of:**
  - **20:**
    - Large Fixed Crew Reward: **yes**
  - **25:**
    - Tiny Fixed Crew Reward: **yes**
  - **25:**
    - Medium Fixed Crew Reward: **yes**
  - **25:**
    - Large Plus Fixed Unity Reward: **yes**
  - **25:**
    - Massive Fixed Influence Reward: **yes**
- Remove modifier **"Gallitep Labour Camp"**
- Sth Bajoran Occupation Clear Gallitep Add 2: **yes**
- **Target "cardassian union":**
  - Trigger event [STH_occupation_situation.51](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.51.md)

### Triggers events

- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.51.md) (`STH_occupation_situation.51`)

## Triggered By (1)

Events that fire this event:

- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.48.md) (`STH_occupation_situation.48`) - via option 1 "Liberate Gallitep."

## Triggers (1)

Events this event fires:

- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.51.md) (`STH_occupation_situation.51`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md)
- depth 1: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.48.md) (`STH_occupation_situation.48`)
- depth 2: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.49.md) (`STH_occupation_situation.49`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
