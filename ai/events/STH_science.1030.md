# Starfleet Science and Engineering

- **Type:** Event
- **ID:** `STH_science.1030`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.1030](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.1030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** Starfleet Science and Engineering (text key `STH_science.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_naval_science_events.txt`

## Description

\[Root.GetRulerTitle\], welcome to our R&D department, where crucial technologies can be added to our research options or researched at our orbital facilities.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_science_diplomacy_engaged"*

## Options (4)

1. Investigate the Omega Particle.
2. Research Breen Weapon.
3. Research the Xahean Dilithium Mastery.
4. Back.

## Option 1 of 4: Investigate the Omega Particle.

Button text key: `STH_science.300.omega`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- Has researched **Thermionic Reactions**
- **Not:** Has researched **Omega Molecule**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Physics Research -70
- Add Research Option: Omega Molecule
- **Add Tech Progress:**
  - Tech: Omega Molecule
  - +0.05 Progress

### Flags set

`naval_science_researching`

## Option 2 of 4: Research Breen Weapon.

Button text key: `STH_science.300.breen`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 500

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"breen_confederacy"* is set
- **Not:** Has researched **Energy Dissipator**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -500
- Set country flag *"unlocked_breen_weapons"*
- Add Research Option: Energy Dissipator
- **Add Tech Progress:**
  - Tech: Energy Dissipator
  - +0.05 Progress

### Flags set

`naval_science_researching`, `unlocked_breen_weapons`

## Option 3 of 4: Research the Xahean Dilithium Mastery.

Button text key: `STH_science.300.xah`

**Tooltip:** *Unlocks the Xahean Dilithium mastery technology, which can provide a boost to your dilithium production.* (key `STH_science.300.xah.tooltip`)

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 500
  - **Not:** Country flag *"xahean_tech_researching"* is set

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"xahean_council"* is set
- Country flag *"klingon_empire"* is set
- Has researched **Galaxy Project Design Principles**
- **Not:** Has researched **Future-Tech Starship Design**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -500, Engineering Research -50
- Set country flag *"xahean_tech_researching"*

### Flags set

`naval_science_researching`, `xahean_tech_researching`

## Option 4 of 4: Back.

Button text key: `STH_science.10.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_science.1010](https://www.stnewhorizons.org/ai/events/STH_science.1010.md)
  - Remove country flag *"naval_science_diplomacy_engaged"*

### Triggers events

- [Klingon War and Science Facility](https://www.stnewhorizons.org/ai/events/STH_science.1010.md) (`STH_science.1010`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_science_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [Klingon War and Science Facility](https://www.stnewhorizons.org/ai/events/STH_science.1010.md) (`STH_science.1010`) - via option 4 "Research rare or special technologies."

## Triggers (1)

Events this event fires:

- [Klingon War and Science Facility](https://www.stnewhorizons.org/ai/events/STH_science.1010.md) (`STH_science.1010`) - from option 4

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
- depth 9: [Klingon War and Science Facility](https://www.stnewhorizons.org/ai/events/STH_science.1010.md) (`STH_science.1010`)
- depth 10: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.1030.md) (`STH_science.1030`) <- **this event**

## Flags set by this event

`naval_science_diplomacy_engaged`, `naval_science_researching`, `unlocked_breen_weapons`, `xahean_tech_researching`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
