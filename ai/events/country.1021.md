# country.1021

- **Type:** Event
- **ID:** `country.1021`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1021](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `country_events_2.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"scientist_aggressor_probes"* is set
- **None of the following:**
  - **Has Relation Flag:**
    - Who: FROM
    - Flag: Scientist Probe Relation

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROMFROM:**
  - **The star system:**
    - Remember this as target *"scientist_probe_system"*
- **Pick a random country:**
  - **Where:**
    - **Reverse Has Relation Flag:**
      - Who: ROOT
      - Flag: Scientist Probe Relation
  - Trigger event [country.1022](https://www.stnewhorizons.org/ai/events/country.1022.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

## Triggers (1)

Events this event fires:

- [Wanderlust: The Drones Defeated](https://www.stnewhorizons.org/ai/events/country.1022.md) (`country.1022`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`country.1021`](https://www.stnewhorizons.org/ai/events/country.1021.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.1021`](https://www.stnewhorizons.org/ai/events/country.1021.md) <- **this event**
- depth 1: [Wanderlust: The Drones Defeated](https://www.stnewhorizons.org/ai/events/country.1022.md) (`country.1022`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
