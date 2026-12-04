# Medical Conference

- **Type:** Event
- **ID:** `STH_militaryship.183`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.183](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.183)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Medical Conference (text key `STH_militaryship.183.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

The Medical conference was a brilliant opportunity to get many experts together in the same venue and as the conversation got flowing, ideas started to be generated and the group have come close to making a huge breakthrough in the treatment of one of the galaxies harmful diseases. \[leader_doctor.GetName\] has asked to say a few extra days to help provide this breakthrough.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"leader_doctor"*
  - +350 Add Experience
- **The owner:**
  - **Randomly choose one of:**
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Tanerian Plague Treatment**
      - Set country flag *"doctor_tech_tanerian_plague_1"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Tanerian Plague Cure**
      - Set country flag *"doctor_tech_tanerian_plague_2"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Laurentian Plague Treatment**
      - Set country flag *"doctor_tech_laurentian_plague_1"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Laurentian Plague Cure**
      - Set country flag *"doctor_tech_laurentian_plague_2"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Seripian Flu Treatment**
      - Set country flag *"doctor_tech_seripian_flu_1"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Seripian Flu Vaccine**
      - Set country flag *"doctor_tech_seripian_flu_2"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Centauran Flu Treatment**
      - Set country flag *"doctor_tech_centauran_flu_1"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Centauran Flu Vaccine**
      - Set country flag *"doctor_tech_centauran_flu_2"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Centauran Flu Vaccine**
      - Set country flag *"doctor_tech_centauran_flu_2"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Ynorian Pox Treatment**
      - Set country flag *"doctor_tech_ynorian_pox_1"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Ynorian Pox Vaccine**
      - Set country flag *"doctor_tech_ynorian_pox_2"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Kentaran Pox Treatment**
      - Set country flag *"doctor_tech_kentaran_pox_1"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Has researched **Kentaran Pox Vaccine**
      - Set country flag *"doctor_tech_kentaran_pox_2"* (30 days)
      - Trigger event [STH_militaryship.184](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) after 5 days

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggers (1)

Events this event fires:

- [Medical breakthrough achieved](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) (`STH_militaryship.184`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Medical Conference](https://www.stnewhorizons.org/ai/events/STH_militaryship.183.md) (`STH_militaryship.183`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Medical Conference](https://www.stnewhorizons.org/ai/events/STH_militaryship.183.md) (`STH_militaryship.183`) <- **this event**
- depth 1: [Medical breakthrough achieved](https://www.stnewhorizons.org/ai/events/STH_militaryship.184.md) (`STH_militaryship.184`)

## Flags set by this event

`doctor_tech_centauran_flu_1`, `doctor_tech_centauran_flu_2`, `doctor_tech_kentaran_pox_1`, `doctor_tech_kentaran_pox_2`, `doctor_tech_laurentian_plague_1`, `doctor_tech_laurentian_plague_2`, `doctor_tech_seripian_flu_1`, `doctor_tech_seripian_flu_2`, `doctor_tech_tanerian_plague_1`, `doctor_tech_tanerian_plague_2`, `doctor_tech_ynorian_pox_1`, `doctor_tech_ynorian_pox_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
