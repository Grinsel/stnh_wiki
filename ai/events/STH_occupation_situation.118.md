# Cardassians enslave the Bajorans

- **Type:** Event
- **ID:** `STH_occupation_situation.118`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.118](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.118)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Cardassians enslave the Bajorans (text key `STH_occupation_situation.118.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Despite years of resistance the Bajoran freedom movement has been ended in an act of betrayal from the Cardassian military which has left the Bajorans as little more than slaves to the will of the Cardassian machine.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor OR Has Carrier Flag: Bajor
  - Remove modifier **"Bajoran Resistance Cells"**
  - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
  - Remove modifier **"Jammed Subspace Communications"**
  - Remove modifier **"Occupation"**

## Options (2)

1. This is Cardassian business.
2. This is worrying.

## Option 1 of 2: This is Cardassian business.

Button text key: `STH_occupation_situation.118.a`

## Option 2 of 2: This is worrying.

Button text key: `STH_occupation_situation.118.b`

### Effects

- Apply opinion modifier *"opinion_concerned"* towards Target "cardassian union"

## Triggered By (1)

Events that fire this event:

- [Peace reached on Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.116.md) (`STH_occupation_situation.116`) - via option 2 "Betray the Bajorans."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Peace reached on Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.116.md) (`STH_occupation_situation.116`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Peace reached on Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.116.md) (`STH_occupation_situation.116`)
- depth 1: [Bajor and Cardassia unite](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.117.md) (`STH_occupation_situation.117`)
- depth 1: [Cardassians enslave the Bajorans](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.118.md) (`STH_occupation_situation.118`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
