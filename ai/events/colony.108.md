# Creatures Defeated

- **Type:** Event
- **ID:** `colony.108`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.108](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** Creatures Defeated (text key `colony.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_ground_combat` ([image](https://www.stnewhorizons.org/pictures/ground_combat.webp))
- **Source file:** `colony_events.txt`

## Description

We have fought off the mass of creatures that attacked our settlements on \[From.From.GetName\]. Their rotting corpses now litter the ground in front of our fortifications, and our security forces are currently in the process of bulldozing the putrid bio-mass into hastily dug landfills.

Some of the genetic matter is of interest to our scientists, however, and the samples they have collected should aid future research in biology.

## Trigger Conditions

The event can only fire if:

- Country flag *"terraforming_mutants_invade_country"* is set
- **FROMFROM:**
  - Has Carrier Flag: Terraforming Mutants Invade Planet

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"terraforming_mutants_invade_country"*
- **FROMFROM:**
  - Set Carrier Flag: Terraforming Mutants Defeated
  - Remove planet flag *"terraforming_mutants_invade_planet"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **FROMFROM:**
  - Add deposit: **Mutant Landfill**
  - ***Behind the scenes:***
    - **Carrier Event:**
      - Id: Colony.109
      - `days = 2500`
      - +100

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_defenders_win`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
