# Country game stats logging options

- **Type:** Event
- **ID:** `STH_policy.100`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.100](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Country game stats logging options (text key `STH_policy.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Allows users to select and deselect extra country data logging on and off for game.log.

This data is stored on your computer in:

Documents/Paradox Interactive/Stellaris/logs/game.log (on Windows).

It can be analysed by using the Star Trek: New Horizons Wiki page feature STNH Log Analyser. All logs and saves used with STNH Log Analyser are processed there entirely locally in your browser. No data is ever sent to a server.

A link to the Star Trek: New Horizons Wiki can be found from Contacts in-game.

The game.log logging logs in-game stats about the various game countries including the player's, the selected map, the game start Q-settings and generates a random game id number for a game.

## Options (6)

1. Turn on normal 10 year pulse country data logging.
2. Turn on extensive 10 year pulse country data logging.
3. Turn on normal 1 year pulse country data logging.
4. Turn on extensive 1 year pulse country data logging.
5. Turn off all country data logging.
6. Back

## Option 1 of 6: Turn on normal 10 year pulse country data logging.

Button text key: `STH_policy.100.a`

### Shows if

The option is only shown if:

- **None of these:**
  - Global flag *"STNH_basic_country_logging_10_year_pulse"* is set
  - Global flag *"STNH_advanced_country_logging_10_year_pulse"* is set
  - Global flag *"STNH_basic_country_logging_1_year_pulse"* is set
  - Global flag *"STNH_advanced_country_logging_1_year_pulse"* is set

### Effects

- Set global flag *"STNH_basic_country_logging_10_year_pulse"*

### Flags set

`STNH_basic_country_logging_10_year_pulse`

## Option 2 of 6: Turn on extensive 10 year pulse country data logging.

Button text key: `STH_policy.100.b`

### Shows if

The option is only shown if:

- **None of these:**
  - Global flag *"STNH_basic_country_logging_10_year_pulse"* is set
  - Global flag *"STNH_advanced_country_logging_10_year_pulse"* is set
  - Global flag *"STNH_basic_country_logging_1_year_pulse"* is set
  - Global flag *"STNH_advanced_country_logging_1_year_pulse"* is set

### Effects

- Set global flag *"STNH_advanced_country_logging_10_year_pulse"*

### Flags set

`STNH_advanced_country_logging_10_year_pulse`

## Option 3 of 6: Turn on normal 1 year pulse country data logging.

Button text key: `STH_policy.100.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Global flag *"STNH_basic_country_logging_10_year_pulse"* is set
  - Global flag *"STNH_advanced_country_logging_10_year_pulse"* is set
  - Global flag *"STNH_basic_country_logging_1_year_pulse"* is set
  - Global flag *"STNH_advanced_country_logging_1_year_pulse"* is set

### Effects

- Set global flag *"STNH_basic_country_logging_1_year_pulse"*

### Flags set

`STNH_basic_country_logging_1_year_pulse`

## Option 4 of 6: Turn on extensive 1 year pulse country data logging.

Button text key: `STH_policy.100.d`

### Shows if

The option is only shown if:

- **None of these:**
  - Global flag *"STNH_basic_country_logging_10_year_pulse"* is set
  - Global flag *"STNH_advanced_country_logging_10_year_pulse"* is set
  - Global flag *"STNH_basic_country_logging_1_year_pulse"* is set
  - Global flag *"STNH_advanced_country_logging_1_year_pulse"* is set

### Effects

- Set global flag *"STNH_advanced_country_logging_1_year_pulse"*

### Flags set

`STNH_advanced_country_logging_1_year_pulse`

## Option 5 of 6: Turn off all country data logging.

Button text key: `STH_policy.100.e`

### Shows if

The option is only shown if:

- Global flag *"STNH_basic_country_logging_10_year_pulse"* is set OR Global flag *"STNH_advanced_country_logging_10_year_pulse"* is set OR Global flag *"STNH_basic_country_logging_1_year_pulse"* is set OR Global flag *"STNH_advanced_country_logging_1_year_pulse"* is set

### Effects

- Remove global flag *"STNH_basic_country_logging_10_year_pulse"*
- Remove global flag *"STNH_advanced_country_logging_10_year_pulse"*
- Remove global flag *"STNH_basic_country_logging_1_year_pulse"*
- Remove global flag *"STNH_advanced_country_logging_1_year_pulse"*

## Option 6 of 6: Back

Button text key: `BACK`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.999](https://www.stnewhorizons.org/ai/events/STH_policy.999.md)

### Triggers events

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)

## Triggered By (1)

Events that fire this event:

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 20 "Advanced country data logging options."

## Triggers (1)

Events this event fires:

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - from option 6

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Country game stats logging options](https://www.stnewhorizons.org/ai/events/STH_policy.100.md) (`STH_policy.100`) <- **this event**

## Flags set by this event

`STNH_advanced_country_logging_10_year_pulse`, `STNH_advanced_country_logging_1_year_pulse`, `STNH_basic_country_logging_10_year_pulse`, `STNH_basic_country_logging_1_year_pulse`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
