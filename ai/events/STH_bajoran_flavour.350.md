# STH_bajoran_flavour.350

- **Type:** Event
- **ID:** `STH_bajoran_flavour.350`
- **Listed in:** [Events > STH_bajoran_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.350](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.350)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_flavour` (faction: bajoran, category: misc, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_bajoran_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 1
- **None of these:**
  - Country flag *"event_spawned"* is set
  - Country flag *"sth_event_country"* is set
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Planet Bajor
  - Is the capital world
- **Owner Main Species:**
  - Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "Updated Bajoran Country updated"*
- Rename to **"Bajoran Provisional Government"**
- Set Country Type: Fail text
- Force Add Civic: Words of the Prophets
- Force Add Civic: D'jarra Caste System
- **Change government:**
  - Authority: Oligarchic
  - **Civics:**
    - Civic: Words of the Prophets
    - Civic: D'jarra Caste System
- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Bajor.Dds
  - **Background:**
    - Category: Backgrounds
    - File: Circle.Dds
  - **Colors:**
    - customcolor1454
    - customcolor1806
    - null
    - null
- Country Add Ethic: Xenophile
- Country Add Ethic: Fanatic Spiritualist
- Set Graphical Culture: Bajoran 01
- Set country flag *"bajoran_republic"*
- Set country flag *"custom_start_screen"*
- Set country flag *"generic_ent"*
- Set country flag *"alpha_beta_empire"*
- Set country flag *"rebel_spawned"*
- Set country flag *"sth_medium_galaxy"*
- Set country flag *"botf_minor"*
- Remember this globally as target *"bajoran_republic"*
- Remove modifier **"Bajoran Resistance Cells"**
- Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
- Remove modifier **"Occupation"**
- Apply modifier **"Liberation Fever"** for 1000 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_created`

## Flags set by this event

`alpha_beta_empire`, `bajoran_republic`, `botf_minor`, `custom_start_screen`, `generic_ent`, `rebel_spawned`, `sth_medium_galaxy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
