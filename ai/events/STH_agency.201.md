# 32nd Century Starfleet Outpost

- **Type:** Event
- **ID:** `STH_agency.201`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.201](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** 32nd Century Starfleet Outpost (text key `STH_agency.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `futuresf_room`
- **Source file:** `STH_agency_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\], we are currently recharging the time crystals after bringing the last fleet through to this century, as soon as it is ready we will attempt to bring reinforcements.

**Condition** (this text is used if):

- Country flag *"32"* is set
- `_united_federation_of_planets_engaged = true`

## Description variant 2 of 2

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **None of the following:**
  - Country flag *"32"* is set
  - `_united_federation_of_planets_engaged = true`
- Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\], and welcome to a small piece of the 32nd Century. I have loyal officers willing to make the journey back in time to assist us, just give me the word and I will bring them to aid us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"32"*
- `_united_federation_of_planets_engaged = true`
- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this globally as target *"future_capital_fleed_spawn"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"32"* is set
    - `_united_federation_of_planets = true`
  - **Copy Techs From:**
    - **Target:** event_target:first_federation

## Options (8)

1. What does this facility do?
2. Hero fleets?
3. Recruit a small fleet.
4. Recruit a medium fleet.
5. Recruit a large fleet.
6. Recruit 32nd Century Heroes.
7. Transfer Fleets.
8. Back

## Option 1 of 8: What does this facility do?

Button text key: `STH_agency.201.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Using time crystals we can bring fleets of modified ships from the 32nd Century to aid us against the Invaders.
- Custom Gui: Enclave Curator Option

## Option 2 of 8: Hero fleets?

Button text key: `STH_agency.201.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** I have a number of Admirals who are most loyal to me and prepared to scarfice their lives and careers to help us.
- Custom Gui: Enclave Curator Option

## Option 3 of 8: Recruit a small fleet.

Button text key: `STH_agency.201.c`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_starfleet_cooldown = true`

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +10, Time Crystal +1, Energy Credits +500
- ***Behind the scenes:***
  - Set country flag *"32"* (180 days)
  - Trigger event [STH_agency.202](https://www.stnewhorizons.org/ai/events/STH_agency.202.md) after 1 days

### Triggers events

- [Fleet from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.202.md) (`STH_agency.202`)

## Option 4 of 8: Recruit a medium fleet.

Button text key: `STH_agency.201.d`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_starfleet_cooldown = true`

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +15, Time Crystal +1, Energy Credits +750
- ***Behind the scenes:***
  - Set country flag *"32"* (250 days)
  - Trigger event [STH_agency.203](https://www.stnewhorizons.org/ai/events/STH_agency.203.md) after 1 days

### Triggers events

- [Fleet from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.203.md) (`STH_agency.203`)

## Option 5 of 8: Recruit a large fleet.

Button text key: `STH_agency.201.e`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `C_starfleet_cooldown = true`

### Effects

- Custom Gui: Enclave Curator Option
- Gain Unity +20, Time Crystal +1, Energy Credits +1000
- ***Behind the scenes:***
  - Set country flag *"32"* (360 days)
  - Trigger event [STH_agency.204](https://www.stnewhorizons.org/ai/events/STH_agency.204.md) after 1 days

### Triggers events

- [Fleet from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.204.md) (`STH_agency.204`)

## Option 6 of 8: Recruit 32nd Century Heroes.

Button text key: `STH_agency.201.f`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_agency.205](https://www.stnewhorizons.org/ai/events/STH_agency.205.md) after 1 days

### Triggers events

- [Heroes from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.205.md) (`STH_agency.205`)

## Option 7 of 8: Transfer Fleets.

Button text key: `STH_agency.201.g`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"32"* is set
    - `_starfleet_fleet_cooldown = true`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_agency.220](https://www.stnewhorizons.org/ai/events/STH_agency.220.md) after 1 days

### Triggers events

- [Transfer Fleet Command](https://www.stnewhorizons.org/ai/events/STH_agency.220.md) (`STH_agency.220`)

## Option 8 of 8: Back

Button text key: `BACK`

### Effects

- Remove country flag *"naval_science_diplomacy_engaged"*

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"32"*
  - `_united_federation_of_planets_engaged = true`

## Triggered By (4)

Events that fire this event:

- [`STH_agency.200`](https://www.stnewhorizons.org/ai/events/STH_agency.200.md) - via its own effects (not a specific option)
- [Heroes from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.205.md) (`STH_agency.205`) - via option 8 "Back."
- [Transfer Fleet Command](https://www.stnewhorizons.org/ai/events/STH_agency.220.md) (`STH_agency.220`) - via option 5 "Back."
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 16 "32nd Century Starfleet."

## Triggers (5)

Events this event fires:

- [Fleet from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.202.md) (`STH_agency.202`) - from option 3
- [Fleet from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.203.md) (`STH_agency.203`) - from option 4
- [Fleet from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.204.md) (`STH_agency.204`) - from option 5
- [Heroes from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.205.md) (`STH_agency.205`) - from option 6
- [Transfer Fleet Command](https://www.stnewhorizons.org/ai/events/STH_agency.220.md) (`STH_agency.220`) - from option 7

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
- depth 9: [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
