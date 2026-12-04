# STH_klingon_mechanics.154

- **Type:** Event
- **ID:** `STH_klingon_mechanics.154`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.154](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.154)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Has valid civic: **Great Houses**
- Is Great House Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Every System Within Border:**
    - **Where:**
      - Star flag *"houseOwner:"* is set
      - *@Root = true*
    - **Every System Planet:**
      - **Where:**
        - Is a colony
      - Set Appropriate House Modifier: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics.150`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.150.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics.150`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.150.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.150`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.150.md)
- depth 1: [`STH_klingon_mechanics.153`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.153.md)
- depth 1: [`STH_klingon_mechanics.154`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.154.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
