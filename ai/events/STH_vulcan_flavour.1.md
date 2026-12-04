# Falor's Journey

- **Type:** Event
- **ID:** `STH_vulcan_flavour.1`
- **Listed in:** [Events > STH_vulcan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_flavour&selectedEvent=STH_vulcan_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_flavour&selectedEvent=STH_vulcan_flavour.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_flavour` (faction: vulcan, category: misc, 5 events)
- **Title:** Falor's Journey (text key `STH_vulcan_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_flavour_events.txt`

## Description

Through storms he crossed the Voroth Sea

To reach the clouded shores of Raal

Where old T'Para offered truth.

He traveled through the windswept hills

And crossed the barren Fire Plains

To find the silent monks of Kir.

Still unfulfilled, he journeyed home

Told stories of the lessons learned

And gained true wisdom by the giving.

An archeological dig in a region suspected to be the site of the ancient city of Gol has uncovered an undamaged original manuscript of T'pren's folk song Falor's Journey.

Several corrections have been noted when compared to the modern telling.

## Trigger Conditions

The event can only fire if:

- Years passed: at least 40
- Species class is **Humanoid**

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `STH_vulcan_flavour.1.a`

### Effects

- Medium Fixed Influence Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- Apply modifier **"Falor's Journey"** for 10 years

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
