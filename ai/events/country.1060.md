# country.1060

- **Type:** Event
- **ID:** `country.1060`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1060](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1060)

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

- Country flag *"scientist_aggressor_pirates"* is set
- **None of the following:**
  - **Has Relation Flag:**
    - Who: FROM
    - Flag: Scientist Pirate Relation

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROMFROM:**
  - **The star system:**
    - **Random System Planet:**
      - **Where:**
        - Is Star: **yes**
      - Remember this as target *"pirate_star"*
- **Pick a random country:**
  - **Where:**
    - **Reverse Has Relation Flag:**
      - Who: ROOT
      - Flag: Scientist Pirate Relation
  - Trigger event [country.1061](https://www.stnewhorizons.org/ai/events/country.1061.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

## Triggers (1)

Events this event fires:

- [Wanderlust: Pirates Destroyed](https://www.stnewhorizons.org/ai/events/country.1061.md) (`country.1061`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`)
- depth 5: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)
- depth 6: [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`)
- depth 7: [country.1045.name](https://www.stnewhorizons.org/ai/events/country.1045.md) (`country.1045`)
- depth 8: [Wanderlust: Pirates Destroyed](https://www.stnewhorizons.org/ai/events/country.1061.md) (`country.1061`)
- depth 9: [`country.1060`](https://www.stnewhorizons.org/ai/events/country.1060.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
