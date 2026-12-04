# STH_terranempire_flavour.14

- **Type:** Event
- **ID:** `STH_terranempire_flavour.14`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.14](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Source file:** `STH_terranempire_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"terran_empire"* is set
  - **For any owned fleet where:**
    - The leader exists
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - The leader exists
    - Trigger event [STH_terranempire_flavour.10](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md)
- **Otherwise:**
  - Trigger event [STH_terranempire_flavour.14](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md) after 7200 days (random delay up to 4500 days)

## Triggered By (4)

Events that fire this event:

- [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.11.md) (`STH_terranempire_flavour.11`) - via option 1 "Understood."
- [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.12.md) (`STH_terranempire_flavour.12`) - via its own effects (not a specific option)
- [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.13.md) (`STH_terranempire_flavour.13`) - via its own effects (not a specific option)
- [`STH_terranempire_flavour.14`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md) (`STH_terranempire_flavour.10`) - from the event's own effects (not a specific option)
- [`STH_terranempire_flavour.14`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md) (`STH_terranempire_flavour.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md) (`STH_terranempire_flavour.10`)
- depth 1: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.11.md) (`STH_terranempire_flavour.11`)
- depth 1: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.12.md) (`STH_terranempire_flavour.12`)
- depth 1: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.13.md) (`STH_terranempire_flavour.13`)
- depth 1: [`STH_terranempire_flavour.14`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
