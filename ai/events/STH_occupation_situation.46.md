# Gallitep labor camp

- **Type:** Event
- **ID:** `STH_occupation_situation.46`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.46](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.46)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Gallitep labor camp (text key `STH_occupation_situation.46.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

A terrifying new horror has been inflicted upon us by the Cardassians, at Gallitep close to the Dakhur Hills, a new forced labor camp has been opened up. Conditions in the camp are considered to be brutal and hostile and a death sentence to many sent there.

## Trigger Conditions

The event can only fire if:

- Country flag *"bajoran_republic"* is set
- Bajoran Under Cardassian Occupation: **yes**
- Bajoran Occupation Delayed Event Can Fire: **yes**

## Options (1)

1. The horror!

## Option 1 of 1: The horror!

Button text key: `STH_occupation_situation.46.a`

### Effects

- **Randomly choose one of:**
  - **50:**
    - Huge Fixed Crew Cost: **yes**
  - **25:**
    - Small Fixed Crew Cost: **yes**
  - **25:**
    - Large Fixed Crew Cost: **yes**
- Apply modifier **"Gallitep Labour Camp"** for 40 years
- Sth Bajoran Occupation Set Gallitep: **yes**

## Triggered By (1)

Events that fire this event:

- [Gallitep labor camp](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.45.md) (`STH_occupation_situation.45`) - via option 1 "Understood."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Gallitep labor camp](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.45.md) (`STH_occupation_situation.45`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gallitep labor camp](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.45.md) (`STH_occupation_situation.45`)
- depth 1: [Gallitep labor camp](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.46.md) (`STH_occupation_situation.46`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
