# STH_klingon_houses.380

- **Type:** Event
- **ID:** `STH_klingon_houses.380`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.380](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.380)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Is Disloyal Great House Country: **yes**
    - **Opinion Level:**
      - Who: Event Target:Klingon Empire
      - Level: at most poor
  - **Randomly choose one of:**
    - **75:**
    - **25:**
      - Set country flag *"rogue_klingon_house"* (5 days)
      - Remember this as target *"rogue_klingon_house"*
      - **Target "klingon empire":**
        - Trigger event [STH_klingon_houses.381](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.381.md) after 2 days

## Triggers (1)

Events this event fires:

- [\[rogue_klingon_house.GetName\] has betrayed the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.381.md) (`STH_klingon_houses.381`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_houses.380`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.380.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_houses.380`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.380.md) <- **this event**
- depth 1: [\[rogue_klingon_house.GetName\] has betrayed the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.381.md) (`STH_klingon_houses.381`)

## Flags set by this event

`rogue_klingon_house`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
