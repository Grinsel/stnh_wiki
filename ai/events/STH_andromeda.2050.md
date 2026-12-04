# STH_andromeda.2050

- **Type:** Event
- **ID:** `STH_andromeda.2050`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.2050](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.2050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"andromeda_invasion_started"* is set
- Target "32 united federation of planets" exists
- Country flag *"32"* is set
- `_united_federation_of_planets = true`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned leader where:**
    - **Not:** Leader flag *"charles_vance"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Random Ruler
    - Species: Event Target:HumanSpecies
    - Name: Charles Vance
    - +5 Skill
    - **Traits:**
      - Trait: 32nd Century Officer
      - Trait: Fleet Admiral
    - **Effect:**
      - Change Leader Portrait: CharVance
      - Set leader flag *"32"*
      - `_starfleet_admiral = true`
      - Set leader flag *"charles_vance"*
      - Remember this globally as target *"adm_vance"*
  - Assign leader: Target "adm vance"

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`charles_vance`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
