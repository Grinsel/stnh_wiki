# Xindi Council

- **Type:** Event
- **ID:** `STH_xindi_mechanic.11`
- **Listed in:** [Events > STH_xindi_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.11](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_mechanic` (faction: xindi, category: misc, 14 events)
- **Title:** Xindi Council (text key `STH_xindi_mechanic.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindiCouncil2` ([image](https://www.stnewhorizons.org/pictures/xindiCouncil2.webp))
- **Source file:** `STH_xindi_mechanic.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Xindi-Arboreal Council Member \[Root.GetRulerName\] has retained \[Root.Leader.GetHerHis\] position of \[Root.GetRulerTitle\].

The Arboreals have historically promoted engineering research, though at the expense of energy production.

## Description variant 2 of 2

Xindi-Arboreal Council Member \[Root.GetRulerName\] has been elected to the position of \[Root.GetRulerTitle\].

The Arboreals have historically promoted engineering research, though at the expense of energy production.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **The leader:**
      - **The species:**
        - Species class is **Arboreal**
- **Then do:**
  - **The leader:**
    - Unassign leader
    - **If the following is true:**
      - Leader flag *"temporary_leader"* is set
    - **Then do:**
      - **Kill leader:**
        - Show Notification: **no**
  - **Create a new leader:**
    - Class: Random Ruler
    - Species: Event Target:Xindi Arboreal
    - Name:
  - **The newly created leader:**
    - Set leader flag *"temporary_leader"*
  - Assign leader: last_created_leader

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_xindi_mechanic.11.a`

### Effects

- ***Behind the scenes:***
  - Remove modifier **"Xindi-Aquatic Leadership"**
  - Remove modifier **"Xindi-Insectoid Leadership"**
  - Remove modifier **"Xindi-Primate Leadership"**
  - Remove modifier **"Xindi-Reptilian Leadership"**
  - Remove modifier **"Xindi-Avian Leadership"**
  - **The species:**
    - Remember this as target *"dominantSpecies"*
  - **Change Dominant Species:**
    - Species: Event Target:Xindi Arboreal
  - Ensure Xindi Council Species Rights: **yes**
- Apply modifier **"Xindi-Arboreal Leadership"**

## Triggered By (1)

Events that fire this event:

- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.10.md) (`STH_xindi_mechanic.10`) - via option 1 "Elect Xindi-Arboreal."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.10.md) (`STH_xindi_mechanic.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.10.md) (`STH_xindi_mechanic.10`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.11.md) (`STH_xindi_mechanic.11`) <- **this event**
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.12.md) (`STH_xindi_mechanic.12`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.13.md) (`STH_xindi_mechanic.13`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.14.md) (`STH_xindi_mechanic.14`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.15.md) (`STH_xindi_mechanic.15`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.16.md) (`STH_xindi_mechanic.16`)

## Flags set by this event

`temporary_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
