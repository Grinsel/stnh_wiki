# Et in Arcadia Ego

- **Type:** Event
- **ID:** `STH_synthetics.45`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.45](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Et in Arcadia Ego (text key `STH_synthetics.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_coppeliusPlanet` ([image](https://www.stnewhorizons.org/pictures/coppeliusPlanet.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

With the battle above the planet concluding with the bombing of the colony, the battle for the hearts and minds of the Androids of Coppelius has only just begun. Many see the attack as the final straw and believe now is the time to unleash the armageddon that the Zhat Vash feared, whilst many more believe that violence is not the way and through peace and cooperation comes the safety and life that is longed for. All we can do now is hope that calmer heads prevail.

## Trigger Conditions

The event can only fire if:

- Country flag *"synthetic_revolution_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"la_sirena_outcome_worst"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **99:**
      - Set country flag *"la_sirena_outcome_endgame_yes"*
      - Set country flag *"la_sirena_outcome_endbattle_yes"*
    - **99:**
      - Set country flag *"la_sirena_outcome_endgame_no"*
      - Set country flag *"la_sirena_outcome_endbattle_no"*
- **If the following is true:**
  - Country flag *"la_sirena_outcome_bad"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
      - Set country flag *"la_sirena_outcome_endgame_yes"*
      - Set country flag *"la_sirena_outcome_endbattle_yes"*
    - **30:**
      - Set country flag *"la_sirena_outcome_endgame_no"*
      - Set country flag *"la_sirena_outcome_endbattle_no"*
- **If the following is true:**
  - Country flag *"la_sirena_outcome_good"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **35:**
      - Set country flag *"la_sirena_outcome_endgame_yes"*
      - Set country flag *"la_sirena_outcome_endbattle_yes"*
    - **65:**
      - Set country flag *"la_sirena_outcome_endgame_no"*
      - Set country flag *"la_sirena_outcome_endbattle_no"*
- **If the following is true:**
  - Country flag *"la_sirena_outcome_best"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **20:**
      - Set country flag *"la_sirena_outcome_endgame_yes"*
      - Set country flag *"la_sirena_outcome_endbattle_yes"*
    - **80:**
      - Set country flag *"la_sirena_outcome_endgame_no"*
      - Set country flag *"la_sirena_outcome_endbattle_no"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Flags set by this event

`la_sirena_outcome_endbattle_no`, `la_sirena_outcome_endbattle_yes`, `la_sirena_outcome_endgame_no`, `la_sirena_outcome_endgame_yes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
