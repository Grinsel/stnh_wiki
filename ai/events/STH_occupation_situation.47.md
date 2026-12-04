# News from Gallitep

- **Type:** Event
- **ID:** `STH_occupation_situation.47`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.47](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.47)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** News from Gallitep (text key `STH_occupation_situation.47.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

With each passing update, we receive further horrific details of the atrocities occurring within the Gallitep Labor Camp, news reaches us that the new director of the camp, a Cardassian Gul named Darhe'el has taken to executing Bajoran workers for his amusement and to keep the up the moral of his own troops.

## Description variant 2 of 5

A sizeable explosion was detected at the Camp in Gallitep today as a reported mining accident released waves of toxic fumes over Bajorans and Cardassians, the camp leader Darhe'el was reportedly off-world during the incident but his punishment is likely to be severe.

## Description variant 3 of 5

We have received more horrifying news from Gallitep as yet more Bajoran workers are killed following an attempted escape from the facility, the Cardassian overseers responded by executing an entire work party as a message to those tempted to try and escape.

## Description variant 4 of 5

Reports coming in from camp insiders suggest that Gul Darhe'el has been recognized as one of the most brutal overseers of any labor camp on Bajor. Innocent Bajorans were executed regularly, but not before they were tortured and humiliated.

## Description variant 5 of 5

The Butcher of Gallitep has struck again as the latest death toll from the labor camp continues to rise.

## Trigger Conditions

The event can only fire if:

- Country flag *"bajoran_republic"* is set
- Bajoran Under Cardassian Occupation: **yes**
- Bajoran Occupation Delayed Event Can Fire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **20:**
    - Set country flag *"gallitep_1"* (10 days)
  - **20:**
    - Set country flag *"gallitep_2"* (10 days)
  - **20:**
    - Set country flag *"gallitep_3"* (10 days)
  - **20:**
    - Set country flag *"gallitep_4"* (10 days)
  - **20:**
    - Set country flag *"gallitep_5"* (10 days)

## Options (1)

1. Something has to be done.

## Option 1 of 1: Something has to be done.

Button text key: `STH_occupation_situation.47.a`

### Effects

- **Randomly choose one of:**
  - **50:**
    - Huge Fixed Crew Cost: **yes**
  - **25:**
    - Small Fixed Crew Cost: **yes**
  - **25:**
    - Large Fixed Crew Cost: **yes**
  - **5:**
    - **The capital planet:**
      - **Random Owned Pop Group:**
        - Kill Single Pop: **yes**
  - **5:**
    - **The capital planet:**
      - +5 Add Planet Devastation
- Sth Bajoran Occupation Add Progress 1: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md)
- depth 1: [News from Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.47.md) (`STH_occupation_situation.47`) <- **this event**

## Flags set by this event

`gallitep_1`, `gallitep_2`, `gallitep_3`, `gallitep_4`, `gallitep_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
