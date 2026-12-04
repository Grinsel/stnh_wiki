# fircon.1200

- **Type:** Event
- **ID:** `fircon.1200`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1200](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `first_contact_dlc_events.txt`

## Trigger Conditions

The event can only fire if:

- Has First Contact Dlc: **yes**
- **Not:** Country flag *"jaunting_traveler_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"jaunting_traveler_chain"*
- **Create a new species:**
  - Name: The Many-Tentacled One
  - Class: MOL
  - Portrait: Normal Molluscoid 02
  - Namelist: PRT1
  - Traits:
  - **Effect:**
    - Remember this as target *"traveler_species"*
- **Create a new country:**
  - Type: Jaunting Traveler Dummy
  - Species: Event Target:Traveler Species
  - **Effect:**
    - Set country flag *"jaunting_traveler_of"*
    - *@root = true*
    - Remember this as target *"jaunting_traveler_country"*
    - **Establish Contact:**
      - Who: Root
      - Location: Root.Owner.Capital Scope.Solar System

## Flags set by this event

`jaunting_traveler_chain`, `jaunting_traveler_of`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
