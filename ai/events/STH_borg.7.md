# STH_borg.7

- **Type:** Event
- **ID:** `STH_borg.7`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7)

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

- Is an Assimilator empire
- **Not:** Country flag *"sth_borg_species_number_refresh_cooldown"* is set
- **Any one of:**
  - **For any country where:**
    - Has communications with The root scope
    - **Any Owned Species:**
      - **Not:** Is Variable Set: BorgSpeciesNumber
  - **Any Owned Species:**
    - **Not:** Is Variable Set: BorgSpeciesNumber

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_borg_species_number_refresh_cooldown"* (180 days)
- **For every country:**
  - **Where:**
    - **Any one of:**
      - **All of:**
        - Has communications with The root scope
        - **Any Owned Species:**
          - **Not:** Is Variable Set: BorgSpeciesNumber
      - Is the same empire as The root scope
  - **Every Owned Species:**
    - **Where:**
      - **Not:** Is Variable Set: BorgSpeciesNumber
    - Remove Species Flag: Species Number Set
  - Trigger event [STH_borg.2](https://www.stnewhorizons.org/ai/events/STH_borg.2.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_borg.2`](https://www.stnewhorizons.org/ai/events/STH_borg.2.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_borg.7`](https://www.stnewhorizons.org/ai/events/STH_borg.7.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.7`](https://www.stnewhorizons.org/ai/events/STH_borg.7.md) <- **this event**
- depth 1: [`STH_borg.2`](https://www.stnewhorizons.org/ai/events/STH_borg.2.md)

## Flags set by this event

`sth_borg_species_number_refresh_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
