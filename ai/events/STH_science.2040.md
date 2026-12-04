# Romulan Ministry of Science

- **Type:** Event
- **ID:** `STH_science.2040`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.2040](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.2040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** Romulan Ministry of Science (text key `STH_science.2020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `jstation_room` ([image](https://www.stnewhorizons.org/pictures/jstation_room.webp))
- **Source file:** `STH_naval_science_events.txt`

## Description

\[Root.GetRulerTitle\], welcome to our R&D department, where crucial technologies can be added to our research options or researched at our orbital facilities.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_science_diplomacy_engaged"*

## Options (6)

1. Investigation Thalaron Radiation.
2. Research the Scimitar.
3. Research the Xahean Dilithium Mastery.
4. Investigate the Omega Particle.
5. Research Breen Weapon.
6. Back.

## Option 1 of 6: Investigation Thalaron Radiation.

Button text key: `STH_science.300.thal`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- Has researched **Thalaron Launcher**
- **Not:** Has researched **Thalaron Planet Steriliser**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -100
- Add Research Option: Thalaron Planet Steriliser
- **Add Tech Progress:**
  - Tech: Thalaron Planet Steriliser
  - +0.05 Progress

### Flags set

`naval_science_researching`

## Option 2 of 6: Research the Scimitar.

Button text key: `STH_science.300.scim`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- Has researched **Reman Design Principles Incorporation**
- Has researched **Large Scale Shipyards**
- **Not:** Has researched **The Sword and the Scimitar**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -100
- Add Research Option: The Sword and the Scimitar
- **Add Tech Progress:**
  - Tech: The Sword and the Scimitar
  - +0.05 Progress

### Flags set

`naval_science_researching`

## Option 3 of 6: Research the Xahean Dilithium Mastery.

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
- Country flag *"romulan_star_empire"* is set
- Has researched **Galaxy Project Design Principles**
- **Not:** Has researched **Future-Tech Starship Design**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -500, Engineering Research -50
- Set country flag *"xahean_tech_researching"*
- ***Behind the scenes:***
  - Trigger event [STH_science.310](https://www.stnewhorizons.org/ai/events/STH_science.310.md) after 400 days (random delay up to 10 days)

### Triggers events

- [Raven Class Science Ship](https://www.stnewhorizons.org/ai/events/STH_science.310.md) (`STH_science.310`)

### Flags set

`naval_science_researching`, `xahean_tech_researching`

## Option 4 of 6: Investigate the Omega Particle.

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
- Gain Energy Credits -1500, Engineering Research -50
- Add Research Option: Omega Molecule
- **Add Tech Progress:**
  - Tech: Omega Molecule
  - +0.05 Progress

### Flags set

`naval_science_researching`

## Option 5 of 6: Research Breen Weapon.

Button text key: `STH_science.300.breen`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"breen_confederacy"* is set
- **Not:** Has researched **Energy Dissipator**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -50
- Set country flag *"unlocked_breen_weapons"*
- Add Research Option: Energy Dissipator
- **Add Tech Progress:**
  - Tech: Energy Dissipator
  - +0.05 Progress

### Flags set

`naval_science_researching`, `unlocked_breen_weapons`

## Option 6 of 6: Back.

Button text key: `STH_science.10.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_science.2010](https://www.stnewhorizons.org/ai/events/STH_science.2010.md)
  - Remove country flag *"naval_science_diplomacy_engaged"*

### Triggers events

- [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2010.md) (`STH_science.2010`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_science_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2010.md) (`STH_science.2010`) - via option 4 "Research rare or special technologies."

## Triggers (2)

Events this event fires:

- [Raven Class Science Ship](https://www.stnewhorizons.org/ai/events/STH_science.310.md) (`STH_science.310`) - from option 3
- [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2010.md) (`STH_science.2010`) - from option 6

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 9: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)
- depth 10: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.300.md) (`STH_science.300`)
- depth 11: [Raven Class Science Ship](https://www.stnewhorizons.org/ai/events/STH_science.310.md) (`STH_science.310`)
- depth 12: [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2040.md) (`STH_science.2040`) <- **this event**

## Flags set by this event

`naval_science_diplomacy_engaged`, `naval_science_researching`, `unlocked_breen_weapons`, `xahean_tech_researching`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
