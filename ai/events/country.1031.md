# country.1031

- **Type:** Event
- **ID:** `country.1031`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1031](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1031)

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

- Country flag *"scisys_4"* is set
- Event chain *"rogue_scientist_2_chain"* is active

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"scientist_pirated"*
- **Create a new country:**
  - Name: NAME Sunblaster Pirates
  - Type: Neutral Faction
- **The newly created country:**
  - Establish Communications No Message: Root
  - **Establish Contact:**
    - Who: Root
  - Set country flag *"scientist_aggressor_pirates"*
  - Remember this as target *"scientist_pirates"*
  - **Create a new fleet:**
    - Name: NAME Sunblaster Pirates
    - **Effect:**
      - Transfer ownership to: Target "scientist pirates"
      - **Create a new ship:**
        - Name: NAME Slices
        - Design: NAME Dagger
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name: NAME Dices
        - Design: NAME Dagger
        - Graphical Culture: Pirate 01
      - Set Location: Event Target:Pirate Star
  - **Set Relation Flag:**
    - Who: Root
    - Flag: Scientist Pirate Relation
- Remove Point Of Interest: Scientist Poi.4
- **Add Event Chain Counter:**
  - Event Chain: Rogue Scientist 2 Chain
  - Counter: Scientist Pursued
  - `amount = 1`
- End event chain: *"rogue_scientist_2_chain"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - Remember this as target *"scientist_portrait"*
- Trigger event [country.1035](https://www.stnewhorizons.org/ai/events/country.1035.md)

## Triggered By (1)

Events that fire this event:

- [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`) - via option 1 "Unfortunate."

## Triggers (1)

Events this event fires:

- [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md) <- **this event**

## Flags set by this event

`scientist_aggressor_pirates`, `scientist_pirated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
