# Labor Camps Open

- **Type:** Event
- **ID:** `STH_occupation_situation.44`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.44](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.44)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Labor Camps Open (text key `STH_occupation_situation.44.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Exciting news from Bajor, the 1st of our new labor camps has now opened across the surface of Bajor the output from the planet's enslaved population will be increased as a result.

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set
- Bajoran Occupation Delayed Event Can Fire: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Alloys
  - `value = 3`
  - `min = 2`
  - `max = 4`

## Triggered By (1)

Events that fire this event:

- [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.43.md) (`STH_occupation_situation.43`) - via option 1 "May the Prophets help us!"

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`)
- depth 1: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) (`STH_occupation_situation.41`)
- depth 2: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.42.md) (`STH_occupation_situation.42`)
- depth 2: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.43.md) (`STH_occupation_situation.43`)
- depth 3: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.44.md) (`STH_occupation_situation.44`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
