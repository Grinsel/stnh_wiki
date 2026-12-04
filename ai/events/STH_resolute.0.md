# USS Resolute Ready for Action

- **Type:** Event
- **ID:** `STH_resolute.0`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.0](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** USS Resolute Ready for Action (text key `STH_resolute.0.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_centaur_class` ([image](https://www.stnewhorizons.org/pictures/centaur_class.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

Following an overhaul of its scientific systems and the inclusion of a number of new sensor arrays the Centaur Class U.S.S Resolute is ready to be returned to active fleet duty from Utopia Planitia. Captain Solano has overseen the work himself and is eager to put the ship through her paces.

Dev Note: Due to the cosmic shifting of the Q continuum, if you have retired the Centaur Class, it will be brought back in service to allow the magic to happen, you can retire it once again after the Resolute appears in by Utopia in about 2 months.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is an Earth story empire
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: at least 207
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: at least 76
- **Not:** Country flag *"resolute_comissioned"* is set
- Country flag *"starfleet_utopia_planitia"* is set

## Options (3)

1. Approve the Plan.
2. Build Manually Later.
3. Reject the Plan.

## Option 1 of 3: Approve the Plan.

Button text key: `STH_resolute.0.a`

### Effects

- Set country flag *"resolute_available"*
- **If the following is true:**
  - Country flag *"drydock_fed_light_cruiser_centaur"* is set
- **Then do:**
  - ***Behind the scenes:***
    - Remove country flag *"drydock_fed_light_cruiser_centaur"*
    - Set variable *"recomissioned_ships"* = 1
    - Set country flag *"5"* (1800 days)
- Trigger event [STH_shipyards.529](https://www.stnewhorizons.org/ai/events/STH_shipyards.529.md) after 200 days
- Set country flag *"resolute_complete"*

### Triggers events

- [USS Resolute NCC-92317 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.529.md) (`STH_shipyards.529`)

### Flags set

`resolute_available`, `resolute_complete`

## Option 2 of 3: Build Manually Later.

Button text key: `STH_resolute.0.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"terran_empire"* is set
  - Country flag *"confederacy_of_earth"* is set

### Effects

- Set country flag *"resolute_available"*
- **If the following is true:**
  - Country flag *"drydock_fed_light_cruiser_centaur"* is set
- **Then do:**
  - ***Behind the scenes:***
    - Remove country flag *"drydock_fed_light_cruiser_centaur"*
    - Set variable *"recomissioned_ships"* = 1
    - Set country flag *"5"* (1800 days)

### Flags set

`resolute_available`

## Option 3 of 3: Reject the Plan.

Button text key: `STH_resolute.0.b`

### Effects

- Set country flag *"resolute_rejected"*

### Flags set

`resolute_rejected`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [USS Resolute NCC-92317 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.529.md) (`STH_shipyards.529`) - from option 1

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
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.31.md) (`STH_shipyards.31`)
- depth 8: [USS Resolute NCC-92317 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.529.md) (`STH_shipyards.529`)
- depth 9: [USS Resolute Ready for Action](https://www.stnewhorizons.org/ai/events/STH_resolute.0.md) (`STH_resolute.0`) <- **this event**

## Flags set by this event

`resolute_available`, `resolute_complete`, `resolute_rejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
