# Remove Starship Wreckage

- **Type:** Event
- **ID:** `STH_relics_flavour.2171`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2171](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2171)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Remove Starship Wreckage (text key `STH_relics_flavour.2171.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_crash_landing` ([image](https://www.stnewhorizons.org/pictures/crash_landing.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The time has come to remove the wreckage of our ship from the planet's surface to avoid cultural interference or our technology falling into the hands of those not able to handle it.

The ship will be removed via a fleet of tugs and returned to the fleet museum.

## Options (1)

1. Retrieve the hull.

## Option 1 of 1: Retrieve the hull.

Button text key: `STH_relics_flavour.2171.a`

### Effects

- Remove Relic: The crashed remains of a Hero Ship
- **Random Galaxy Planet:**
  - **Where:**
    - Has active modifier **Starship Crash Site**
  - Remove modifier **"Starship Crash Site"**

## Triggered By (1)

Events that fire this event:

- [Starship Crash Site](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2170.md) (`STH_relics_flavour.2170`) - via option 1 "Proceed."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Starship Crash Site](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2170.md) (`STH_relics_flavour.2170`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Starship Crash Site](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2170.md) (`STH_relics_flavour.2170`)
- depth 1: [Remove Starship Wreckage](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2171.md) (`STH_relics_flavour.2171`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
