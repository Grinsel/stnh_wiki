# fircon.26

- **Type:** Event
- **ID:** `fircon.26`
- **Listed in:** [Events > fircon](groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.26](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_events.txt`

## Trigger Conditions

The event can only fire if:

- Has researched **Holographic Projection Grid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Controlled Ship:**
  - **Where:**
    - Ship size is **Observation Station**
    - **The fleet:**
      - Is Cloaked: **no**
  - **The fleet:**
    - Trigger event [fircon.28](fircon.28.md) after 1 days

## Triggers (1)

Events this event fires:

- [`fircon.28`](fircon.28.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`fircon.26`](fircon.26.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.26`](fircon.26.md) <- **this event**
- depth 1: [`fircon.28`](fircon.28.md)

---

[Events index](index.md) | [All areas](../index.md)
