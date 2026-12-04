# Medical breakthrough achieved

- **Type:** Event
- **ID:** `STH_militaryship.184`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.184](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.184)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Medical breakthrough achieved (text key `STH_militaryship.184.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

After many sleepless nights and various caffeinated beverages the team of doctors have managed to make a major breakthrough in creating a cure for the Tanerian Plague which will help many sufferers across our worlds.

This is a fantastic achievement.

## Description variant 2 of 6

After many sleepless nights and various caffeinated beverages the team of doctors have managed to make a major breakthrough in creating a cure for the Laurentian Plague which will help many sufferers across our worlds.

This is a fantastic achievement.

## Description variant 3 of 6

After many sleepless nights and various caffeinated beverages the team of doctors have managed to make a major breakthrough in creating a cure for the Seripian Flu which will help many sufferers across our worlds.

This is a fantastic achievement.

## Description variant 4 of 6

After many sleepless nights and various caffeinated beverages the team of doctors have managed to make a major breakthrough in creating a cure for the Centauran Flu which will help many sufferers across our worlds.

This is a fantastic achievement.

## Description variant 5 of 6

After many sleepless nights and various caffeinated beverages the team of doctors have managed to make a major breakthrough in creating a cure for the Ynorian Pox which will help many sufferers across our worlds.

This is a fantastic achievement.

## Description variant 6 of 6

After many sleepless nights and various caffeinated beverages the team of doctors have managed to make a major breakthrough in creating a cure for the Kentaran Plague which will help many sufferers across our worlds.

This is a fantastic achievement.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"doctor_tech_tanerian_plague_1"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Tanerian Plague Treatment
- **Otherwise, if:**
  - Country flag *"doctor_tech_tanerian_plague_2"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Tanerian Plague Cure
- **Otherwise, if:**
  - Country flag *"doctor_tech_laurentian_plague_1"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Laurentian Plague Treatment
- **Otherwise, if:**
  - Country flag *"doctor_tech_laurentian_plague_2"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Laurentian Plague Cure
- **Otherwise, if:**
  - Country flag *"doctor_tech_seripian_flu_1"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Seripian Flu Treatment
- **Otherwise, if:**
  - Country flag *"doctor_tech_seripian_flu_2"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Seripian Flu Vaccine
- **Otherwise, if:**
  - Country flag *"doctor_tech_centauran_flu_1"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Centauran Flu Treatment
- **Otherwise, if:**
  - Country flag *"doctor_tech_centauran_flu_2"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Centauran Flu Vaccine
- **Otherwise, if:**
  - Country flag *"doctor_tech_ynorian_pox_1"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Ynorian Pox Treatment
- **Otherwise, if:**
  - Country flag *"doctor_tech_ynorian_pox_2"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Ynorian Pox Vaccine
- **Otherwise, if:**
  - Country flag *"doctor_tech_kentaran_pox_1"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Kentaran Pox Treatment
- **Otherwise, if:**
  - Country flag *"doctor_tech_kentaran_pox_2"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Kentaran Pox Vaccine

## Options (1)

1. Good News.

## Option 1 of 1: Good News.

Button text key: `sth_good_news`

## Triggered By (1)

Events that fire this event:

- [Medical Conference](https://www.stnewhorizons.org/ai/events/STH_militaryship.183.md) (`STH_militaryship.183`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Medical Conference](https://www.stnewhorizons.org/ai/events/STH_militaryship.183.md) (`STH_militaryship.183`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Medical Conference](https://www.stnewhorizons.org/ai/events/STH_militaryship.183.md) (`STH_militaryship.183`)
- depth 1: [Medical breakthrough achieved](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) (`STH_militaryship.184`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
