# sth_start.27

- **Type:** Event
- **ID:** `sth_start.27`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.27](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.27 - Prims Evolution kicked off"*
- **For every country:**
  - **Where:**
    - Country flag *"capellan_tribes"* is set OR Country flag *"onlies_union_states"* is set OR Is Stnh Primative:
    - **Any Situation:**
      - Is Situation Type: Zoonotic Plague
  - Add Tech Progress Situation: **yes**
  - *Log: "sth_start.27 - \[THIS.GetName\] evolution kicked off"*
  - **The capital planet:**
    - Add Extra Start Buildings: **yes**
- **For every country:**
  - **Where:**
    - Is player-controlled
    - Has valid civic: **Domestic Focus** OR Country flag *"sth_minor_country"* is set
  - Force Remove Civic: Domestic Focus
  - Remove country flag *"sth_minor_country"*
  - Set country flag *"sth_medium_country"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Flags set by this event

`sth_medium_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
