# STH_borg.300

- **Type:** Event
- **ID:** `STH_borg.300`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.300](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- **FROMFROM:**
  - **The owner:**
    - Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - Remember this as target *"planet"*
- **If the following is true:**
  - **FROMFROM:**
    - **Not:** Has Carrier Flag: Original Owner:@Root
  - **For any country where:**
    - **FROMFROM:**
      - Has Carrier Flag: Original Owner:@Prev
    - Is not an Assimilator
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - **FROMFROM:**
        - Has Carrier Flag: Original Owner:@Prev
      - Is not an Assimilator
    - Remember this as target *"originalOwner"*
  - Trigger event [STH_borg.301](https://www.stnewhorizons.org/ai/events/STH_borg.301.md)
- **Otherwise:**
  - Trigger event [STH_borg.302](https://www.stnewhorizons.org/ai/events/STH_borg.302.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_win`

## Triggers (2)

Events this event fires:

- [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.301.md) (`STH_borg.301`) - from the event's own effects (not a specific option)
- [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.302.md) (`STH_borg.302`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md) <- **this event**
- depth 1: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.301.md) (`STH_borg.301`)
- depth 1: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.302.md) (`STH_borg.302`)
- depth 2: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.303.md) (`STH_borg.303`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
