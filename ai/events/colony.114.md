# The Liberation of \[From.From.GetName\]

- **Type:** Event
- **ID:** `colony.114`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.114](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** The Liberation of \[From.From.GetName\] (text key `colony.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_victorious_army` ([image](https://www.stnewhorizons.org/pictures/victorious_army.webp))
- **Source file:** `colony_events.txt`

## Description

Our expeditionary forces have liberated \[From.From.GetName\] from the mutated horrors that were occupying our main settlements. Their rotting corpses are now littering the ground, and our troops are currently in the process of bulldozing the putrid bio-mass into hastily dug landfills.

Pockets of survivors are emerging all across the \[From.From.GetPlanetMoon\], but many lives have been lost.

## Trigger Conditions

The event can only fire if:

- Country flag *"terraforming_mutants_invade_country"* is set
- **FROMFROM:**
  - Has Carrier Flag: Terraforming Mutants Won

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"terraforming_mutants_invade_country"*
- **FROMFROM:**
  - Set Carrier Flag: Terraforming Mutants Defeated
  - Remove planet flag *"terraforming_mutants_won"*
  - Transfer ownership to: ROOT
  - **Every Owned Pop Group:**
    - Remove Pop Group Flag: Event Purge
  - **Every Owned Pop Group:**
    - Remove modifier **"Recently Conquered"**
    - Apply modifier **"Liberation Fever"** for 3600 days

## Options (1)

1. Time to rebuild.

## Option 1 of 1: Time to rebuild.

Button text key: `colony.114.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_win`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
