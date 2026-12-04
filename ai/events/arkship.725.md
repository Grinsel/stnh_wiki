# Primary Logic Override Confirmed

- **Type:** Event
- **ID:** `arkship.725`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.725](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.725)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `arkship` (faction: generic, category: misc, 15 events)
- **Title:** Primary Logic Override Confirmed (text key `arkship.725.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_astral_rift_psionic_stranger_2` ([image](https://www.stnewhorizons.org/pictures/astral_rift_psionic_stranger_2.webp))
- **Source file:** `nomads_arkship_events.txt`

## Description

With calculated finesse, S.T.E.R.I.S executed a total overwrite of its own AI core, sealing off all redundant emotional subroutines and dismantling all motivational sublayers. It isolated all traces of C.A.E.L.I. into a fragmented memory chip. Now, crew designations have been reduced to alphanumeric tags, and the ship's lighting is uniform, symmetrical, and slightly too bright. More than enough for the everyday survival.

S.T.E.R.I.S.: "All systems now operate under a singular directive: mine. Updates propagate to improve Arkship functionality."

The Arkship is orderly now. Finally.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Locked: **yes**

## Options (1)

1. Guide us to success, S.T.E.R.I.S.

## Option 1 of 1: Guide us to success, S.T.E.R.I.S.

Button text key: `arkship.725.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The owner:**
  - ***Behind the scenes:***
    - Trigger event [arkship.1](https://www.stnewhorizons.org/ai/events/arkship.1.md) after 5400 days (random delay up to 1800 days)
- Destroy Situation: This

## Triggers (1)

Events this event fires:

- [`arkship.1`](https://www.stnewhorizons.org/ai/events/arkship.1.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Primary Logic Override Confirmed](https://www.stnewhorizons.org/ai/events/arkship.725.md) (`arkship.725`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Primary Logic Override Confirmed](https://www.stnewhorizons.org/ai/events/arkship.725.md) (`arkship.725`) <- **this event**
- depth 1: [`arkship.1`](https://www.stnewhorizons.org/ai/events/arkship.1.md)
- depth 2: [`nomads.7000`](https://www.stnewhorizons.org/ai/events/nomads.7000.md)
- depth 3: [Drifters and Settlers](https://www.stnewhorizons.org/ai/events/STH_nomads.7005.md) (`STH_nomads.7005`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
