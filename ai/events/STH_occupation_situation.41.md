# Terok Nor

- **Type:** Event
- **ID:** `STH_occupation_situation.41`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.41](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Terok Nor (text key `STH_occupation_situation.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

People of Bajor, as of this morning the Cardassian Union has granted permission to construct our newest orbital facility, which we have named 'Terok Nor' We will be rounding up and selecting those we need to help construct the starbase and work within its state of the art ore processing bays to ensure that your world continues to remain useful to the Cardassian Union.

## Trigger Conditions

The event can only fire if:

- Country flag *"bajoran_republic"* is set
- Bajoran Under Cardassian Occupation: **yes**
- Bajoran Occupation Delayed Event Can Fire: **yes**

## Options (1)

1. Terok Nor is contructed.

## Option 1 of 1: Terok Nor is contructed.

Button text key: `STH_occupation_situation.41.a`

### Effects

- Sth Bajoran Occupation Add Progress 5: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_occupation_situation.43](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.43.md) after 360 days (random delay up to 30 days)
  - **Every Relation:**
    - **Where:**
      - **None of these:**
        - Is the same as Target "cardassian union"
        - Is the same as The root scope
      - Has communications with The root scope
    - Trigger event [STH_occupation_situation.42](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.42.md) after 6 days

### Triggers events

- [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.42.md) (`STH_occupation_situation.42`)
- [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.43.md) (`STH_occupation_situation.43`)

## Triggered By (1)

Events that fire this event:

- [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`) - via option 1 "Construct Terok Nor."

## Triggers (2)

Events this event fires:

- [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.42.md) (`STH_occupation_situation.42`) - from option 1
- [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.43.md) (`STH_occupation_situation.43`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`)
- depth 1: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) (`STH_occupation_situation.41`) <- **this event**
- depth 2: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.42.md) (`STH_occupation_situation.42`)
- depth 2: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.43.md) (`STH_occupation_situation.43`)
- depth 3: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.44.md) (`STH_occupation_situation.44`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
