# House Divided

- **Type:** Event
- **ID:** `STH_klingon_mechanics.2`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.2](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** House Divided (text key `STH_klingon_mechanics.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

In the face of conflict with the \[From.GetName\], all true Klingon warriors must put aside their disputes to unite against their common enemy.

The ongoing rebellions that have plagued the Empire have formally ended.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **FROM:**
  - **Not:** Country flag *"klingon_rebel_house"* is set
- **For any country where:**
  - Country flag *"klingon_rebel_house"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country flag *"klingon_rebel_house"* is set
  - **For every owned planet:**
    - Transfer ownership to: Root
    - **The star system:**
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Root

## Options (1)

1. Qapla'!

## Option 1 of 1: Qapla'!

Button text key: `STH_klingon_mechanics.2.a`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1.md)
- depth 1: [House Divided](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2.md) (`STH_klingon_mechanics.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
