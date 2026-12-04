# Mutants Overrun \[From.From.GetName\]

- **Type:** Event
- **ID:** `colony.113`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.113](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** Mutants Overrun \[From.From.GetName\] (text key `colony.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `colony_events.txt`

## Description

Our main forces on \[From.From.GetName\] have been decimated by the onslaught of the mutated creatures! The vile beasts are now roaming free across the entire colony, butchering our colonists with impunity. There are reports of survivors having fled the settlements to hide in the countryside, but it's only a matter of time before they are found by the marauding creatures.

## Trigger Conditions

The event can only fire if:

- Country flag *"terraforming_mutants_invade_country"* is set
- **FROMFROM:**
  - Has Carrier Flag: Terraforming Mutants Invade Planet

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - Set Carrier Flag: Terraforming Mutants Won
  - Remove planet flag *"terraforming_mutants_invade_planet"*
  - **Every Owned Pop Group:**
    - Set Pop Group Flag: Event Purge

## Options (1)

1. We must send military relief!

## Option 1 of 1: We must send military relief!

Button text key: `colony.113.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_defenders_lose`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
