# Transfer Fleet Command

- **Type:** Event
- **ID:** `STH_agency.220`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.220](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.220)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Transfer Fleet Command (text key `STH_agency.220.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federation_flag_32` ([image](https://www.stnewhorizons.org/pictures/federation_flag_32.webp))
- **Source file:** `STH_agency_events.txt`

## Description

As part of the ungoing war operation we request control of the following fleets to join with ours to defeat the invaders.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"32"* is set
    - `_united_federation_of_planets = true`
  - Remember this as target *"32"*
  - `_united_federation_of_planets = true`
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
    - Remember this as target *"fleetChoice1"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **None of these:**
        - Fleet flag *"32"* is set
        - `_starfleet_hq = true`
        - Target "fleetChoice1" exists AND Is the same as Target "fleetChoice1"
    - Remember this as target *"fleetChoice2"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **None of these:**
        - Fleet flag *"32"* is set
        - `_starfleet_hq = true`
        - Target "fleetChoice1" exists AND Is the same as Target "fleetChoice1"
        - Target "fleetChoice2" exists AND Is the same as Target "fleetChoice2"
    - Remember this as target *"fleetChoice3"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **None of these:**
        - Fleet flag *"32"* is set
        - `_starfleet_hq = true`
        - Target "fleetChoice1" exists AND Is the same as Target "fleetChoice1"
        - Target "fleetChoice2" exists AND Is the same as Target "fleetChoice2"
        - Target "fleetChoice2" exists AND Is the same as Target "fleetChoice3"
    - Remember this as target *"fleetChoice4"*

## Options (5)

1. Transfer \[fleetChoice1.GetName\].
2. Transfer \[fleetChoice2.GetName\].
3. Transfer \[fleetChoice3.GetName\].
4. Request a revised list.
5. Back.

## Option 1 of 5: Transfer \[fleetChoice1.GetName\].

Button text key: `theFederation.1202.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 99
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 49

### Shows if

The option is only shown if:

- Target "fleetChoice1" exists

### Effects

- Set country flag *"32"* (90 days)
- Gain Influence -100, Unity -50
- ***Behind the scenes:***
  - **Target "fleetChoice1":**
    - Set fleet flag *"starfleet_32_borrowed"*
    - Set Location: Root.Capital Scope
    - Transfer ownership to: The root scope

### Flags set

`starfleet_32_borrowed`

## Option 2 of 5: Transfer \[fleetChoice2.GetName\].

Button text key: `theFederation.1202.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 99
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 49

### Shows if

The option is only shown if:

- Target "fleetChoice2" exists

### Effects

- Set country flag *"32"* (90 days)
- Gain Influence -100, Unity -50
- ***Behind the scenes:***
  - **Target "fleetChoice2":**
    - Set fleet flag *"starfleet_32_borrowed"*
    - Set Location: Root.Capital Scope
    - Transfer ownership to: The root scope

### Flags set

`starfleet_32_borrowed`

## Option 3 of 5: Transfer \[fleetChoice3.GetName\].

Button text key: `theFederation.1202.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 99
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 49

### Shows if

The option is only shown if:

- Target "fleetChoice3" exists

### Effects

- Set country flag *"32"* (90 days)
- Gain Influence -100, Unity -50
- ***Behind the scenes:***
  - **Target "fleetChoice3":**
    - Set fleet flag *"starfleet_32_borrowed"*
    - Set Location: Root.Capital Scope
    - Transfer ownership to: The root scope

### Flags set

`starfleet_32_borrowed`

## Option 4 of 5: Request a revised list.

Button text key: `theFederation.170.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_agency.220](https://www.stnewhorizons.org/ai/events/STH_agency.220.md)

### Triggers events

- [Transfer Fleet Command](https://www.stnewhorizons.org/ai/events/STH_agency.220.md) (`STH_agency.220`)

## Option 5 of 5: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_agency.201](https://www.stnewhorizons.org/ai/events/STH_agency.201.md)

### Triggers events

- [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`)

## Triggered By (2)

Events that fire this event:

- [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`) - via option 7 "Transfer Fleets."
- [Transfer Fleet Command](https://www.stnewhorizons.org/ai/events/STH_agency.220.md) (`STH_agency.220`) - via option 4 "Request a revised list."

## Triggers (2)

Events this event fires:

- [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`) - from option 5
- [Transfer Fleet Command](https://www.stnewhorizons.org/ai/events/STH_agency.220.md) (`STH_agency.220`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`)
- depth 10: [Transfer Fleet Command](https://www.stnewhorizons.org/ai/events/STH_agency.220.md) (`STH_agency.220`) <- **this event**

## Flags set by this event

`starfleet_32_borrowed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
