# Heroes from the Future

- **Type:** Event
- **ID:** `STH_agency.205`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.205](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Heroes from the Future (text key `STH_agency.205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `future_starfleet` ([image](https://www.stnewhorizons.org/pictures/future_starfleet.webp))
- **Source file:** `STH_agency_events.txt`

## Description

My officers stand ready to make the leap to this century to aid us in battle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this globally as target *"future_capital_fleed_spawn"*

## Options (8)

1. Recruit Adira Tal.
2. Recruit Su'Kal.
3. Recruit Cleveland Booker.
4. Recruit Osyraa.
5. Recruit Ryn.
6. Recruit L'Teis Kardashev.
7. Recruit Sahil.
8. Back.

## Option 1 of 8: Recruit Adira Tal.

Button text key: `STH_agency.205.a`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_Adira_Tal = true`
    - Country flag *"import_32C_fleet"* is set

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +20, Time Crystal +5, Energy Credits +1000
- ***Behind the scenes:***
  - Set country flag *"32"*
  - `C_Adira_Tal = true`
  - Set country flag *"import_32C_fleet"* (30 days)
  - Trigger event [STH_agency.206](https://www.stnewhorizons.org/ai/events/STH_agency.206.md) after 5 days

### Triggers events

- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.206.md) (`STH_agency.206`)

### Flags set

`import_32C_fleet`

## Option 2 of 8: Recruit Su'Kal.

Button text key: `STH_agency.205.b`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_sukal = true`
    - Country flag *"import_32C_fleet"* is set

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +20, Time Crystal +5, Energy Credits +1000
- ***Behind the scenes:***
  - Set country flag *"32"*
  - `C_sukal = true`
  - Set country flag *"import_32C_fleet"* (30 days)
  - Trigger event [STH_agency.207](https://www.stnewhorizons.org/ai/events/STH_agency.207.md) after 5 days

### Triggers events

- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.207.md) (`STH_agency.207`)

### Flags set

`import_32C_fleet`

## Option 3 of 8: Recruit Cleveland Booker.

Button text key: `STH_agency.205.c`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_booker = true`
    - Country flag *"import_32C_fleet"* is set

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +20, Time Crystal +5, Energy Credits +1000
- ***Behind the scenes:***
  - Set country flag *"32"*
  - `C_booker = true`
  - Set country flag *"import_32C_fleet"* (30 days)
  - Trigger event [STH_agency.208](https://www.stnewhorizons.org/ai/events/STH_agency.208.md) after 5 days

### Triggers events

- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.208.md) (`STH_agency.208`)

### Flags set

`import_32C_fleet`

## Option 4 of 8: Recruit Osyraa.

Button text key: `STH_agency.205.d`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_Osyraa = true`
    - Country flag *"import_32C_fleet"* is set

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +20, Time Crystal +5, Energy Credits +1000
- ***Behind the scenes:***
  - Set country flag *"32"*
  - `C_Osyraa = true`
  - Set country flag *"import_32C_fleet"* (30 days)
  - Trigger event [STH_agency.209](https://www.stnewhorizons.org/ai/events/STH_agency.209.md) after 5 days

### Triggers events

- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.209.md) (`STH_agency.209`)

### Flags set

`import_32C_fleet`

## Option 5 of 8: Recruit Ryn.

Button text key: `STH_agency.205.e`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_Ryn = true`
    - Country flag *"import_32C_fleet"* is set

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +20, Time Crystal +5, Energy Credits +1000
- ***Behind the scenes:***
  - Set country flag *"32"*
  - `C_Ryn = true`
  - Set country flag *"import_32C_fleet"* (30 days)
  - Trigger event [STH_agency.210](https://www.stnewhorizons.org/ai/events/STH_agency.210.md) after 5 days

### Triggers events

- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.210.md) (`STH_agency.210`)

### Flags set

`import_32C_fleet`

## Option 6 of 8: Recruit L'Teis Kardashev.

Button text key: `STH_agency.205.f`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_Kardashev = true`
    - Country flag *"import_32C_fleet"* is set

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +20, Time Crystal +5, Energy Credits +1000
- ***Behind the scenes:***
  - Set country flag *"32"*
  - `C_Kardashev = true`
  - Trigger event [STH_agency.211](https://www.stnewhorizons.org/ai/events/STH_agency.211.md) after 5 days

### Triggers events

- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.211.md) (`STH_agency.211`)

## Option 7 of 8: Recruit Sahil.

Button text key: `STH_agency.205.g`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_Sahil = true`
    - Country flag *"import_32C_fleet"* is set

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +20, Time Crystal +5, Energy Credits +1000
- ***Behind the scenes:***
  - Set country flag *"32"*
  - `C_Sahil = true`
  - Set country flag *"import_32C_fleet"* (30 days)
  - Trigger event [STH_agency.212](https://www.stnewhorizons.org/ai/events/STH_agency.212.md) after 5 days

### Triggers events

- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.212.md) (`STH_agency.212`)

### Flags set

`import_32C_fleet`

## Option 8 of 8: Back.

Button text key: `sth_back`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_agency.201](https://www.stnewhorizons.org/ai/events/STH_agency.201.md)

### Triggers events

- [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"32"*
  - `_united_federation_of_planets_engaged = true`

## Triggered By (1)

Events that fire this event:

- [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`) - via option 6 "Recruit 32nd Century Heroes."

## Triggers (8)

Events this event fires:

- [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`) - from option 8
- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.206.md) (`STH_agency.206`) - from option 1
- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.207.md) (`STH_agency.207`) - from option 2
- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.208.md) (`STH_agency.208`) - from option 3
- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.209.md) (`STH_agency.209`) - from option 4
- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.210.md) (`STH_agency.210`) - from option 5
- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.211.md) (`STH_agency.211`) - from option 6
- [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.212.md) (`STH_agency.212`) - from option 7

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
- depth 10: [Heroes from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.205.md) (`STH_agency.205`) <- **this event**

## Flags set by this event

`import_32C_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
