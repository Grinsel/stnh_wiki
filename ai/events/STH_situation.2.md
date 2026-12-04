# Ketracel White Addiction removed

- **Type:** Event
- **ID:** `STH_situation.2`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.2](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Ketracel White Addiction removed (text key `STH_situation.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genetics` ([image](https://www.stnewhorizons.org/pictures/genetics.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Our scientists have made a major breakthrough in ridding the Jem'Hadar of their addiction to the chemical drug Ketracel White.

By slightly modifying a number of key genome pairs we have successfully tricked the soldier's bodies into converting regular foods sources into the missing compound their body requires.

It does neutralise some of the benefits of the White and doesnt provide a full cure, but it does give the Jem'Hadar under our care more freedom than ever before.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"the_dominion"* is set

## Options (1)

1. The Jem'Hadar are free.

## Option 1 of 1: The Jem'Hadar are free.

Button text key: `STH_situation.2.a`

### Effects

- **Every Owned Pop Group:**
  - **Where:**
    - Species class is **Gene-Engineered**
  - **Modify Species:**
    - Species: Event Target:JemHadarSpecies
    - Base: Event Target:JemHadarSpecies
    - Lose trait: **Ketracel-White Addiction**
    - Change Scoped Species: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
