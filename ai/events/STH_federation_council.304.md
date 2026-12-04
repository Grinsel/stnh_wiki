# Pirates Attack

- **Type:** Event
- **ID:** `STH_federation_council.304`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.304](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.304)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Pirates Attack (text key `STH_federation_council.304.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:subject_in_need.capital_scope`
- **Picture:** `sth_GFX_evt_pirateParty` ([image](https://www.stnewhorizons.org/pictures/pirateParty.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

A band of pirates have intercepted the convoy before it can reach its destination. Defend the shipment and ensure that it reaches its destination.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Country flag *"subject_in_need"* is set
  - Remember this as target *"subject_in_need"*
- **Target "subject in need.capital scope":**
  - Remember this as target *"pirate_home"*
  - **The star system:**
    - Remember this as target *"capital_system"*
- Set global flag *"pirate_band_convoy_ongoing"* (150 days)

## Options (1)

1. Red Alert!

## Option 1 of 1: Red Alert!

Button text key: `STH_federation_council.304.a`

### Effects

- ***Behind the scenes:***
  - **Create a new country:**
    - Name: NAME Pirates
    - Type: Pirate
    - Species: Event Target:Owner Species
    - Name List: PRT1
    - **Flag:**
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - black
        - black
        - null
        - null
    - **Effect:**
      - Set country flag *"pirate_band_convoy"*
      - Remember this as target *"pirate_band_convoy"*
  - **Target "pirate band convoy":**
    - Rename to **""**
    - Randomize Flag Symbol: Pirate
    - **For every country:**
      - Establish Communications No Message: Prev
    - Create Pirate Fleet: **yes**
    - **The newly created fleet:**
      - Set fleet flag *"pirate_band_convoy_fleet"*

### Flags set

`pirate_band_convoy`, `pirate_band_convoy_fleet`

## Flags set by this event

`pirate_band_convoy`, `pirate_band_convoy_fleet`, `pirate_band_convoy_ongoing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
