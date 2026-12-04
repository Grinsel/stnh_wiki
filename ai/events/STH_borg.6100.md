# STH_borg.6100

- **Type:** Event
- **ID:** `STH_borg.6100`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6100](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Depending on:**
    - Trigger: Has Country Flag
    - **The Borg Collective:**
      - **The root scope -> The source's source:**
        - **Set Fleet Adaptation Debuff:**
          - Borg Scope: Root.From
          - Empire: Borg Collective
    - **Borg Cooperative:**
      - **The root scope -> The source's source:**
        - **Set Fleet Adaptation Debuff:**
          - Borg Scope: Root.From
          - Empire: Borg Cooperative
    - **Unimatrix Zero:**
      - **The root scope -> The source's source:**
        - **Set Fleet Adaptation Debuff:**
          - Borg Scope: Root.From
          - Empire: Unimatrix Zero
    - **Assimilation Cube Country:**
      - **The root scope -> The source's source:**
        - **Set Fleet Adaptation Debuff:**
          - Borg Scope: Event Target:BorgCollective
          - Empire: Borg Collective

## Triggered By (1)

Events that fire this event:

- [The Borg have adapted](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md) (`STH_borg.6102`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`)
- depth 1: [The Borg have adapted](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md) (`STH_borg.6102`)
- depth 2: [`STH_borg.6100`](https://www.stnewhorizons.org/ai/events/STH_borg.6100.md) <- **this event**
- depth 2: [`STH_borg.6103`](https://www.stnewhorizons.org/ai/events/STH_borg.6103.md)
- depth 2: [`STH_borg.6104`](https://www.stnewhorizons.org/ai/events/STH_borg.6104.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
