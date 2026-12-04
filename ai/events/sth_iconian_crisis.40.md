# \[FromFrom.GetName\] has fallen

- **Type:** Event
- **ID:** `sth_iconian_crisis.40`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.40](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** \[FromFrom.GetName\] has fallen (text key `sth_iconian_crisis.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianGateway` ([image](https://www.stnewhorizons.org/pictures/iconianGateway.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

Our defenses on \[FromFrom.GetName\] have fallen and the Iconian Empire has taken control of our world.

It appears they are using their advanced technology to create an Orbital Gateway, we can only assume they are planning to bring their fleets through to our space.

## Trigger Conditions

The event can only fire if:

- Global flag *"iconian_crisis_ongoing"* is set
- **Not:** Global flag *"iconian_crisis_finished"* is set
- **FROM:**
  - Country flag *"iconian_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - Remember this as target *"iconian_invaded_planet"*

## Options (1)

1. We must fight on.

## Option 1 of 1: We must fight on.

Button text key: `sth_iconian_crisis.40.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"iconian_crisis_starting_country"* is set
  - Add Seen Bypass Type: Iconian Gateway
  - **Add Event Chain Counter:**
    - Event Chain: Iconian Crisis Chain
    - Counter: Number of Invaded Worlds
    - `amount = 1`
- **FromFrom:**
  - **The star system:**
    - **Spawn Megastructure:**
      - Name: Iconian Empire
      - Type: Iconian Orbital Gateway
      - +25 Orbit Distance
      - Owner: Event Target:Iconian Empire
      - Graphical Culture: Iconian 01
      - Random Pos: **yes**
      - +360 Orbit Angle
      - **Init Effect:**
        - Set Megastructure Flag: Iconian Gateway Mega
- Add Seen Bypass Type: Iconian Gateway

### Flags set

`iconian_gateway_mega`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_defenders_lose`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `iconian_crisis_chain`

- **Title:** none in the data
- **Counters:** `iconian_num_invaded_planets` (goal )
- **Picture:** `sth_GFX_evt_iconianProbe`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (2):** [\[Root.GetName\] has been reclaimed](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.41.md) (`sth_iconian_crisis.41`), [Iconian Empire Defeated](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.43.md) (`sth_iconian_crisis.43`)

## Flags set by this event

`iconian_gateway_mega`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
