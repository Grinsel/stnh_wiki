# country.1026

- **Type:** Event
- **ID:** `country.1026`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1026](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1026)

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

- Event chain *"rogue_scientist_2_chain"* is active

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this as target *"capital_location"*
- **Pick a random system:**
  - **Where:**
    - **None of these:**
      - Star flag *"hostile_system"* is set
      - Star flag *"capital_system"* is set
      - Star flag *"current_scientist_1_system"* is set
      - Star flag *"current_scientist_2_system"* is set
      - Star flag *"scientist_system_1"* is set
      - Star flag *"scientist_system_2"* is set
      - Star flag *"scientist_system_3"* is set
      - Star class is **Black Hole**
      - space_owner exists
    - Is Pirate System: **no**
    - **Distance:**
      - Source: Event Target:Capital Location
      - Use Bypasses: **no**
      - +3 Min Jumps
      - +8 Max Jumps
  - Set star flag *"scientist_system_4"*
  - Remember this as target *"scientist_system_4"*
  - **The root scope:**
    - **Create a point of interest:**
      - Id: Scientist Poi.4
      - Name: The Hunt Continues
      - Desc: Having deciphered the prototype Science Ship's peculiar energy signatures and applied some fairly complex mathematics, we now know what system the Chair fled to.
      - Event Chain: Rogue Scientist 2 Chain
      - Location: Event Target:Scientist System 4

## Triggered By (1)

Events that fire this event:

- [Wanderlust: Special Project Completed](https://www.stnewhorizons.org/ai/events/country.1025.md) (`country.1025`) - via option 1 "OK"

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Wanderlust: Special Project Completed](https://www.stnewhorizons.org/ai/events/country.1025.md) (`country.1025`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Wanderlust: Special Project Completed](https://www.stnewhorizons.org/ai/events/country.1025.md) (`country.1025`)
- depth 1: [`country.1026`](https://www.stnewhorizons.org/ai/events/country.1026.md) <- **this event**

## Flags set by this event

`scientist_system_4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
