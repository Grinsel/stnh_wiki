# observation.1100

- **Type:** Event
- **ID:** `observation.1100`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1100](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1100)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `observation_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **Not:** Country flag *"observation_1100_fired"* is set
  - Pre Ftl Modern Era: **yes**
  - Current Awareness Level: at least medium
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost:**
      - Has Mission: Specimen Collection
    - **Observation Outpost Owner:**
      - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"observation_1100_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **Observation Outpost Owner:**
      - Trigger event [observation.1101](https://www.stnewhorizons.org/ai/events/observation.1101.md)
      - **Set Relation Flag:**
        - Who: Event Target:Pre Ftl Country
        - Flag: Defense Force
- Set Situation Flag: Has Ongoing Observation Event Chain

## Triggers (1)

Events this event fires:

- [\[pre_ftl_planet.GetName\]: Anti-Alien Task Force](https://www.stnewhorizons.org/ai/events/observation.1101.md) (`observation.1101`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md) <- **this event**
- depth 1: [\[pre_ftl_planet.GetName\]: Anti-Alien Task Force](https://www.stnewhorizons.org/ai/events/observation.1101.md) (`observation.1101`)
- depth 2: [\[pre_ftl_planet.GetName\]: Task Force Activities](https://www.stnewhorizons.org/ai/events/observation.1102.md) (`observation.1102`)
- depth 3: [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`)
- depth 3: [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`)
- depth 3: [\[pre_ftl_planet.GetName\]: Surgical Strike](https://www.stnewhorizons.org/ai/events/observation.1105.md) (`observation.1105`)

## Flags set by this event

`observation_1100_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
