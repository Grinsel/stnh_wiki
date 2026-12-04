# Cardassia withdraws from Bajor

- **Type:** Event
- **ID:** `STH_occupation_situation.110`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.110](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Cardassia withdraws from Bajor (text key `STH_occupation_situation.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The last of our transports has arrived back into Cardassian space following our decision to abandon the peasant Bajorans to their backwater planet. They will soon learn the meaning of crossing the Cardassian people and no doubt they will come crawling back to us begging for our help.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Occupying another world"**
- Apply opinion modifier *"opinion_broke_away_from"* towards Target "bajoran republic"

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Small Fixed Influence Cost: **yes**
- Set country flag *"cardassian_bajoran_occupation_finished"*

### Flags set

`cardassian_bajoran_occupation_finished`

## Triggered By (1)

Events that fire this event:

- [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.108.md) (`STH_occupation_situation.108`) - via option 1 "Withdraw from Bajor."

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 2: [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.108.md) (`STH_occupation_situation.108`)
- depth 3: [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.110.md) (`STH_occupation_situation.110`) <- **this event**

## Flags set by this event

`cardassian_bajoran_occupation_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
