# Children of Tama

- **Type:** Event
- **ID:** `STH_tamarian_flavour.2`
- **Listed in:** [Events > STH_tamarian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-tamarian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tamarian_flavour&selectedEvent=STH_tamarian_flavour.2](https://www.stnewhorizons.org/events.html?namespace=STH_tamarian_flavour&selectedEvent=STH_tamarian_flavour.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tamarian_flavour` (faction: generic, category: misc, 2 events)
- **Title:** Children of Tama (text key `STH_tamarian_flavour.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tamarian1` ([image](https://www.stnewhorizons.org/pictures/tamarian1.webp))
- **Source file:** `STH_tamarian_flavour_events.txt`

## Description

A team of \[Root.GetSpeciesName\] linguists have made significant progress in understanding the Tamarian language.

Our universal translators have been updated with an Idiomatic Translation Module to convey the meaning behind their speech.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Species class is **Humanoid**
  - **ROOT:**
    - **Set Relation Flag:**
      - Who: Previous
      - Flag: Translated

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_tamarian_flavour.2.a`

### Effects

- ***Behind the scenes:***

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
