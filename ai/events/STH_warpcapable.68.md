# Symbiosis

- **Type:** Event
- **ID:** `STH_warpcapable.68`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.68](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.68)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Symbiosis (text key `STH_warpcapable.68.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

What have you done?!

You will have ruined our economy and made an enemy of the Brekkian Alliance this day!

You may come to regret this action.

## Options (1)

1. We stand by our actions.

## Option 1 of 1: We stand by our actions.

Button text key: `STH_warpcapable.68.a`

### Effects

- **Response text:** STH Warpcapable.68.C.Response
- **Pick a random country:**
  - **Where:**
    - Country flag *"brekkian_alliance"* is set
  - Apply opinion modifier *"opinion_insult"* towards The root scope
  - **Add Casus Belli:**
    - Type: Cb Revenge
    - Who: Root
    - `days = 600`
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
    - **40:**
      - **Pick a random country:**
        - **Where:**
          - Country flag *"brekkian_alliance"* is set
        - **Declare War:**
          - **Target:** root
          - Attacker War Goal: Wg Revenge

## Triggered By (1)

Events that fire this event:

- [Symbiosis - Cure found](https://www.stnewhorizons.org/ai/events/STH_warpcapable.67.md) (`STH_warpcapable.67`) - via option 1 "They deserve this chance."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Symbiosis - Cure found](https://www.stnewhorizons.org/ai/events/STH_warpcapable.67.md) (`STH_warpcapable.67`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Symbiosis - Cure found](https://www.stnewhorizons.org/ai/events/STH_warpcapable.67.md) (`STH_warpcapable.67`)
- depth 1: [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.68.md) (`STH_warpcapable.68`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
