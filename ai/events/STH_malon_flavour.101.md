# Antimatter disposal breakthrough

- **Type:** Event
- **ID:** `STH_malon_flavour.101`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.101](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Antimatter disposal breakthrough (text key `STH_malon_flavour.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theOrbOfProphecy1` ([image](https://www.stnewhorizons.org/pictures/theOrbOfProphecy1.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Our engineers and scientists have completed their efforts to convert our technology to the more eco friendly solution that we discovered. This has now eliminated the need to dispose of the waste products from our worlds and will provide a greener, cleaner future for our people.

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set
- **Not:** Country flag *"malon_waste_disposal"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Is the capital world
  - Apply modifier **"Lush"**
  - Apply modifier **"Planet Cleaned up"**
  - Add deposit: **Black Soil**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_malon_flavour.101.a`

### Effects

- Massive Political Bundle: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
