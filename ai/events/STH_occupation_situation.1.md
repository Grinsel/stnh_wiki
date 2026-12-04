# Starvation strikes Cardassia Prime

- **Type:** Event
- **ID:** `STH_occupation_situation.1`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.1](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Starvation strikes Cardassia Prime (text key `STH_occupation_situation.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Years of neglect and over taxation of the skant resources of Cardassia Prime have finally caught up with the people of the Cardassian Union and now a period of harsh stellar activity from the Cardassian sun has ruined the crop growth for this season and put a strain on the already over worked food replication power grids.

Environmentalists have been warning about this day from behind the scenes for many years, but have been ignored by those in power.

Experts are predicting unless more drastic action is taken Cardassia Prime will struggle for a number of years.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- Years passed: at least 165
- Country flag *"cardassian_union"* is set
- **None of these:**
  - Country flag *"cardassian_bajoran_occupation_started"* is set
  - Country flag *"cardassian_bajoran_occupation_finished"* is set
  - Country flag *"cardassian_bajoran_occupation_rejected"* is set
  - Country flag *"bajor_freedom"* is set
- **Any one of:**
  - Global flag *"STH_canon_mode_on"* is set
  - Global flag *"galactic_war_YES"* is set
  - **Resource Income Compare:**
    - Resource: Food
    - Value: at most 0
  - **Resource Income Compare:**
    - Resource: Minerals
    - Value: at most 0
  - **Resource Income Compare:**
    - Resource: Energy Credits
    - Value: at most 0
  - **Resource Income Compare:**
    - Resource: Brizeen Nitrate
    - Value: at most 0
  - **Resource Income Compare:**
    - Resource: Luxuries
    - Value: at most 0
  - **Resource Income Compare:**
    - Resource: Supplies
    - Value: at most 0
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Planet Cardassia
  - **Not:** Has active modifier **Starvation**

## Options (1)

1. We must look outside Cardassia for resources.

## Option 1 of 1: We must look outside Cardassia for resources.

Button text key: `STH_occupation_situation.1.a`

### Effects

- Trigger event [STH_occupation_situation.4](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.4.md) after 100 days (random delay up to 30 days)
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Cardassia
  - Apply modifier **"Starvation"**

### Triggers events

- [Resources low on Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.4.md) (`STH_occupation_situation.4`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Resources low on Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.4.md) (`STH_occupation_situation.4`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Starvation strikes Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1.md) (`STH_occupation_situation.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Starvation strikes Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1.md) (`STH_occupation_situation.1`) <- **this event**
- depth 1: [Resources low on Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.4.md) (`STH_occupation_situation.4`)
- depth 2: [Cardassia wishes to annex Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md) (`STH_occupation_situation.10`)
- depth 2: [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
