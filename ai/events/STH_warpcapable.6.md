# Pre-Warp Cultures

- **Type:** Event
- **ID:** `STH_warpcapable.6`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.6](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Pre-Warp Cultures (text key `STH_warpcapable.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

This civilisation has not yet left their homeworld and developed faster than light capabilities, and whilst their potential is limitless right now they need to progress on their own journey towards leaving their own planet and beyond if they are to ever influence the wider galaxy.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - **None of these:**
    - Country flag *"warpcapable_age"* is set
    - Country type is **Warp Capable**
    - Country type is **Agency**
    - Country type is **Great House**
    - Country type is **Science Ship**
    - Country type is **Shipyard**
    - Country type is **Future Agency**
    - Country type is **Neutral Zone**
    - Country type is **Demilitarized Zone**
    - Country flag *"starfleet_utopia_planetia_country"* is set
    - Country flag *"terran_utopia_shipyards_country"* is set
    - Country flag *"klingon_science_country"* is set
    - Country flag *"romulan_science_country"* is set
    - Country flag *"dominion_science_country"* is set
    - Country flag *"starfleet_naval_museum_country"* is set
    - Country flag *"terran_naval_museum_country"* is set
    - Country flag *"praetorian_naval_museum_country"* is set
    - Country flag *"klingon_war_museum_country"* is set
    - Country flag *"undine_vanguard"* is set
    - Country flag *"the_borg_collective"* is set
    - Country flag *"trill_symbiosis_commission"* is set
    - Country flag *"andine_illuminatus"* is set
    - Country flag *"q_continuum"* is set
    - Country flag *"andromeda_vanguard_attack_country"* is set
    - Country flag *"andromeda_invaders"* is set
    - Is Mercenary: **yes**
    - Country type is **Enclave**
- **THIS:**
  - Is Infester: OR Is not an Assimilator

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"warp_cap_contact_empire"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [`STH_first_contact.1002`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_first_contact.1002`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1002.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_first_contact.1002`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1002.md)
- depth 1: [Pre-Warp Cultures](https://www.stnewhorizons.org/ai/events/STH_warpcapable.6.md) (`STH_warpcapable.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
