# Bajor Rises Up

- **Type:** Event
- **ID:** `STH_occupation_situation.61`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.61](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Bajor Rises Up (text key `STH_occupation_situation.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The Bajoran peasants and farmers have taken up arms against us and banded together to form an organised Resistance movement!

These terrorists are now capable of harming our interests on Bajor and inflicting serious harm to our operations there.

## Options (1)

1. They will regret this!

## Option 1 of 1: They will regret this!

Button text key: `STH_occupation_situation.61.a`

### Effects

- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [STH_occupation_situation.62](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.62.md)

### Triggers events

- [Bajor Rises Up](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.62.md) (`STH_occupation_situation.62`)

## Triggered By (1)

Events that fire this event:

- [The Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.60.md) (`STH_occupation_situation.60`) - via option 1 "The Bajoran Resistance."

## Triggers (1)

Events this event fires:

- [Bajor Rises Up](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.62.md) (`STH_occupation_situation.62`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.60.md) (`STH_occupation_situation.60`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.60.md) (`STH_occupation_situation.60`)
- depth 1: [Bajor Rises Up](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.61.md) (`STH_occupation_situation.61`) <- **this event**
- depth 1: [Bajor is ours](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.63.md) (`STH_occupation_situation.63`)
- depth 2: [Bajor Rises Up](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.62.md) (`STH_occupation_situation.62`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
