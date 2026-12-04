# STH_trill_mechanics.200

- **Type:** Event
- **ID:** `STH_trill_mechanics.200`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.200](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_trill_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - Country flag *"trill_republic"* is set
  - **All of:**
    - **For any country where:**
      - Country flag *"trill_republic"* is set
      - Country type is **Ufp Member World**
    - Country flag *"united_federation_of_planets"* is set
- **The source:**
  - Is Species: Event Target:TrillSpecies
  - **None of these:**
    - Has trait **Joined Trill**
    - Has trait **Dax Symbiont**
    - Has trait **Dax Symbiont**
    - Has trait **Dax Symbiont**
    - Has trait **Dax Symbiont**
    - Has trait **Dax Symbiont**
    - Has trait **Dax Symbiont**
    - Has trait **Dax Symbiont**
    - Has trait **Dax Symbiont**
    - Has trait **Dax Symbiont**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"trill_republic"* is set
  - Remember this as target *"trill"*
- **The source:**
  - **If the following is true:**
    - **The species:**
      - Species class is **Humanoid**
    - **None of these:**
      - Has trait **Joined Trill**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
  - **Then do:**
    - **Randomly choose one of:**
      - **90:**
      - **10:**
        - **The source:**
          - **Set Timed Leader Flag:**
            - Flag: Temp Trill Flag
            - `days = 5`
          - +200 Add Experience
        - Trigger event [STH_trill_mechanics.201](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.201.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_spawned`

## Triggers (1)

Events this event fires:

- [`STH_trill_mechanics.201`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.201.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_trill_mechanics.200`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.200.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_trill_mechanics.200`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.200.md) <- **this event**
- depth 1: [`STH_trill_mechanics.201`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.201.md)

## Flags set by this event

`temp_trill_flag`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
