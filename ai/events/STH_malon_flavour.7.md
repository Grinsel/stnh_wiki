# Failure to dispose of radiation

- **Type:** Event
- **ID:** `STH_malon_flavour.7`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.7](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Failure to dispose of radiation (text key `STH_malon_flavour.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_malonFreigher1` ([image](https://www.stnewhorizons.org/pictures/malon1.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Failure to complete the task of removing the waste products from are planet has resulted in a catastrophic breakdown of our containment systems and a spillage of waste product out onto the planets surface. Conditions on the planet's surface have been harmed by our failure to react.

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Malon Prime
  - Set Carrier Flag: Waste Build Up
  - +1 Add Planet Devastation
  - Apply modifier **"Toxic Waste build up"** for 1500 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
