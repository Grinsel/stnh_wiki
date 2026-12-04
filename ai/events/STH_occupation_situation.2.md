# Cardassia Starvation Over

- **Type:** Event
- **ID:** `STH_occupation_situation.2`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.2](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Cardassia Starvation Over (text key `STH_occupation_situation.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Through careful management of the remaining resources and the hard work by planetary environmentalists and leading agricultural experts we have made a significant dent in the impact in the global starvation that has been plaguing Cardassia Prime.

The government has officially declared the crisis on the homeworld as over.

## Trigger Conditions

The event can only fire if:

- Years passed: at least 170
- Country flag *"cardassian_union"* is set
- **Resource Income Compare:**
  - Resource: Food
  - Value: at least 0

## Options (1)

1. Good news.

## Option 1 of 1: Good news.

Button text key: `STH_occupation_situation.2.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Cardassia
  - Remove modifier **"Starvation"**
  - Apply modifier **"Starvation"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
