# observation.1200

- **Type:** Event
- **ID:** `observation.1200`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1200](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1200)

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
  - Is Regular Pre Ftl: **yes**
  - **Not:** Country flag *"observation_1200_fired"* is set
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost:**
      - Has Mission: Specimen Collection
    - **Observation Outpost Owner:**
      - Is player-controlled
      - **None of the following:**
        - **Has Relation Flag:**
          - Who: Root.Owner
          - Flag: Brain Implants

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"observation_1200_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **Observation Outpost Owner:**
      - Trigger event [observation.1201](https://www.stnewhorizons.org/ai/events/observation.1201.md)
      - **Set Relation Flag:**
        - Who: Event Target:Pre Ftl Country
        - Flag: Brain Implants
- Set Situation Flag: Has Ongoing Observation Event Chain

## Triggers (1)

Events this event fires:

- [\[pre_ftl_planet.GetName\]: Implant Malfunctions](https://www.stnewhorizons.org/ai/events/observation.1201.md) (`observation.1201`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md) <- **this event**
- depth 1: [\[pre_ftl_planet.GetName\]: Implant Malfunctions](https://www.stnewhorizons.org/ai/events/observation.1201.md) (`observation.1201`)
- depth 2: [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md)
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Embraced](https://www.stnewhorizons.org/ai/events/observation.1205.md) (`observation.1205`)
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Not Removed](https://www.stnewhorizons.org/ai/events/observation.1203.md) (`observation.1203`)

## Flags set by this event

`observation_1200_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
