# Liberation of Gallitep

- **Type:** Event
- **ID:** `STH_occupation_situation.50`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.50](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Liberation of Gallitep (text key `STH_occupation_situation.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Despite the best efforts of the Resistance Cell the camp guards can fend off the attack, with many members of the cell captured or killed in the assault, a new attack will need to be arranged, but it will take some time for Resistance to regain it's strength in this region.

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

- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Resistance Fighter**
  - **Kill leader:**
    - Show Notification: **yes**
- Remove modifier **"Gallitep Labour Camp"**
- Sth Bajoran Occupation Clear Gallitep Subtract 2: **yes**
- **Target "cardassian union":**
  - Trigger event [STH_occupation_situation.52](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.52.md)

### Triggers events

- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.52.md) (`STH_occupation_situation.52`)

## Triggered By (1)

Events that fire this event:

- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.48.md) (`STH_occupation_situation.48`) - via option 1 "Liberate Gallitep."

## Triggers (1)

Events this event fires:

- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.52.md) (`STH_occupation_situation.52`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md)
- depth 1: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.48.md) (`STH_occupation_situation.48`)
- depth 2: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.50.md) (`STH_occupation_situation.50`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
