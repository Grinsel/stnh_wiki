# Utopia Planitia Fleet Yards

- **Type:** Event
- **ID:** `STH_shipyards.1002`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1002](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Utopia Planitia Fleet Yards (text key `STH_shipyards.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

With the completion of the Utopia Planitia Fleet Yards on the surface of Mars, the Starfleet Corp of Engineers have recommended the construction of fleet yards in geosynchronous orbit above the planet. With the construction of these yards we will be able to construct additional Starship designs including Flagships.

Dev Note: The Utopia Planitia Megastructure is the new facility that will allow you to build either Military or Science Flagships and Legend Ships using a new game mechanic. Flagships will no longer be available via regular ship yards.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"STH_shipyards.1002_cooldown"* is set
  - Country flag *"starfleet_utopia_planitia"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"STH_shipyards.1002_cooldown"* (30 days)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

**Tooltip:** *The Utopia Planitia Fleet Yard Megastructure allows for the construction of Flagships and Legendary Ships.* (key `STH_shipyards.1002.tooltip`)

### Effects

- Set country flag *"starfleet_utopia_planitia_available"*

### Flags set

`starfleet_utopia_planitia_available`

## Flags set by this event

`starfleet_utopia_planitia_available`, `STH_shipyards.1002_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
