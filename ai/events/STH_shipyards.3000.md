# STH_shipyards.3000

- **Type:** Event
- **ID:** `STH_shipyards.3000`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.3000](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.3000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_shipyards_events.txt`

## Trigger Conditions

The event can only fire if:

- **THIS:**
  - Country flag *"terran_utopia_shipyards_country"* is set OR Country flag *"starfleet_utopia_planetia_country"* is set OR Country flag *"terran_utopia_planitia"* is set OR Country flag *"starfleet_utopia_planitia"* is set OR Country flag *"confederation_utopia_planitia"* is set
- **FROMFROM:**
  - Fleet flag *"starfleet_utopia_planetia"* is set OR Fleet flag *"imperial_shipyards"* is set OR Fleet flag *"confederation_shipyards"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Fed Utopia Planitia
  - Destroy Ambient Object: THIS
- Remove country flag *"terran_utopia_planitia"*
- Remove country flag *"starfleet_utopia_planitia"*
- Remove country flag *"confederation_utopia_planitia"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Has Utopia Planitia
  - Remove planet flag *"has_megastructure"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
