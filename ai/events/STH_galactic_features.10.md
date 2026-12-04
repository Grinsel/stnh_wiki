# Doomsday Machine

- **Type:** Event
- **ID:** `STH_galactic_features.10`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.10](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Doomsday Machine (text key `STH_galactic_features.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `sth_GFX_evt_doomsday_2` ([image](https://www.stnewhorizons.org/pictures/doomsday2.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Our fleet in the \[doomsdayMachineSystem.GetName\] system has encountered an alien vessel of enormous size. It appears to be constructed of solid neutronium and as such would be capable of sustaining enormous damage.

It has failed to respond to hails, and appears to be entirely automated. A ring of tractor beams are being used to dismember the planet it orbits.

If it cannot be stopped the death toll could be catastrophic!

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **FROM:**
  - Country type is **Doomsday Machine**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"encounteredDoomsday"*

## Options (1)

1. What is that?!

## Option 1 of 1: What is that?!

Button text key: `STH_galactic_features.10.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_first_contact`

## Flags set by this event

`encounteredDoomsday`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
