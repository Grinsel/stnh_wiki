# Terok Nor

- **Type:** Event
- **ID:** `STH_occupation_situation.42`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.42](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.42)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Terok Nor (text key `STH_occupation_situation.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Cardassia has proudly announced the construction of its latest orbital ore processing facility above the annexed world of Bajor, boosting an ability to process resources at an ever-increasing rate and proclaiming the station to be the pinnacle of Cardassian engineering and mastery.

## Trigger Conditions

The event can only fire if:

- Bajoran Occupation Delayed Event Can Fire: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) (`STH_occupation_situation.41`) - via option 1 "Terok Nor is contructed."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`)
- depth 1: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) (`STH_occupation_situation.41`)
- depth 2: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.42.md) (`STH_occupation_situation.42`) <- **this event**
- depth 2: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.43.md) (`STH_occupation_situation.43`)
- depth 3: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.44.md) (`STH_occupation_situation.44`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
