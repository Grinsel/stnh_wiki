# D'Arsay Research Report: Physiology

- **Type:** Event
- **ID:** `STH_galactic_features.1042`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1042](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1042)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Research Report: Physiology (text key `STH_galactic_features.1042.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_darsayMasaka` ([image](https://www.stnewhorizons.org/pictures/darsayMasaka.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Our researchers are slowly coming to a startling conclusion concerning the D'Arsay people themselves: they were poikilothermic, meaning their bodies and mental states were highly influenced by fluctuation in temperature. This could explain their obsession with the sun, or why Masaka, their sun goddess, was so highly tied with times of brute actions, sacrifice and war.

We arrive at this conclusion from a careful study of the D'Arsay holographic records of their former cities. It is clear that heat management was paramount - stone buildings designed to convey heat upwards, large, open, flowing chambers meant to carefully distribute heat and sunlight. The drastic distinction between the airy and cool chambers of Korgano and the suffocating fortresses of Maska also now made sense. The very architecture of the buildings and the way they channelled heat would shape the behaviour of everyone in the building.

## Trigger Conditions

The event can only fire if:

- **Any Owned Megastructure:**
  - Is Megastructure Type: D'Arsay Array
- **Not:** Country flag *"recentDarsayFluff"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

### Effects

- ***Behind the scenes:***
  - Set country flag *"recentDarsayFluff"* (720 days)
- **Add Stored Research:**
  - Type: Society
  - `amount = 50`

### Flags set

`recentDarsayFluff`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`recentDarsayFluff`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
