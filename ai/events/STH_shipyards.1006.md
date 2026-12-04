# Utopia Planitia Fleet Yards

- **Type:** Event
- **ID:** `STH_shipyards.1006`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1006](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Utopia Planitia Fleet Yards (text key `STH_shipyards.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

With the completion of the Utopia Planitia Fleet Yards on the surface of Mars, the Starfleet Corp of Engineers have recommended the construction of fleet yards in geosynchronous orbit above the planet. With the construction of these yards we will be able to construct additional Starship designs including Flagships.

Dev Note: The Utopia Planitia Megastructure is the new facility that will allow you to build either Military or Science Flagships and Legend Ships using a new game mechanic. Flagships will no longer be available via regular ship yards.

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire OR Country flag *"terran_empire"* is set
- Is player-controlled
- Years passed: at least 6
- **None of these:**
  - Country flag *"starfleet_utopia_planitia_available"* is set
  - Country flag *"starfleet_utopia_planitia"* is set
  - Country flag *"terran_utopia_planitia"* is set
  - Country flag *"confederation_utopia_planitia"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Set country flag *"starfleet_utopia_planitia_available"*
- **If the following is true:**
  - **Not:** Has researched **The Mars Initiative**
- **Then do:**
  - **Give Technology:**
    - Tech: The Mars Initiative

### Flags set

`starfleet_utopia_planitia_available`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_shipyards.1005`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1005.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_shipyards.1005`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1005.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_shipyards.1005`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1005.md)
- depth 1: [Utopia Planitia Fleet Yards](https://www.stnewhorizons.org/ai/events/STH_shipyards.1006.md) (`STH_shipyards.1006`) <- **this event**

## Flags set by this event

`starfleet_utopia_planitia_available`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
