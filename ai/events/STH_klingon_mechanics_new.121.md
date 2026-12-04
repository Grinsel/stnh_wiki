# \[factionCountryTemp.GetName\] has rebelled

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.121`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.121](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** \[factionCountryTemp.GetName\] has rebelled (text key `STH_klingon_mechanics.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

Following our attempt to seize control of a world that rightly belongs to us \[factionCountryTemp.GetName\] has acted with complete dishonour and rebelled against the Empire. All fleets, planets and individuals of \[factionCountryTemp.GetName\] should now be considered traitors.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Get House Leader Or Gin Tak: **yes**
- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_planet_rebel"* is set
  - Remember this as target *"factionCountryTemp"*

## Options (1)

1. They will pay dearly.

## Option 1 of 1: They will pay dearly.

Button text key: `STH_klingon_mechanics.120.a`

### Effects

- **Target "factionCountryTemp":**
  - **Set Subject Of:**
    - Who: Root
    - Preset: Great House Disloyal
  - **The overlord:**
    - **Every Agreement:**
      - **Where:**
        - Agreement Preset: Great House Disloyal
      - **Set Agreement Preset:**
        - Preset: Great House Disloyal
        - Apply Terms: **yes**
  - Set variable *"houseDisloyalty"* = 200
  - **Every Relation:**
    - **Where:**
      - **Has Opinion Modifier:**
        - Who: Prev
        - Modifier: Allied Houses
    - Set variable *"houseDisloyalty"* = 100
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Ally has been Insulted

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
