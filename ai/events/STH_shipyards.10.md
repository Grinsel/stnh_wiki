# Advanced Starship Design Bureau

- **Type:** Event
- **ID:** `STH_shipyards.10`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.10](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Advanced Starship Design Bureau (text key `STH_shipyards.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `utopia_planitia_room` ([image](https://www.stnewhorizons.org/pictures/utopia_planitia_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the Chief Engineer of the Starfleet Advanced Starship Design Bureau (ASDB) here at the Utopia Planitia Fleet Yards. The Design Bureau is here to work on advanced starship designs and allows the commission of our new Flagships and other vessels with advanced technology designed to give our very finest crews the edge they need.

How can the Design Bureau assist you today?

**Condition** (this text is used if):

- **Not:** Country flag *"terran_empire"* is set

## Description variant 2 of 5

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the Chief Engineer of the Imperial Advanced Starship Design Bureau (ASDB) here at the Utopia Planitia Fleet Yards. The Design Bureau is here to work on advanced starship designs and allows the commission of our new Flagships and other vessels with advanced technology designed to give the empire the power to defeat our enemies.

How can the Design Bureau assist you today?

**Condition** (this text is used if):

- Country flag *"terran_empire"* is set

## Description variant 3 of 5

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], the Advanced Shipyard Construction Programme is currently committed to an advanced vessel at Utopia Planitia. The Design Bureau can commission only one advanced vessel at a time. Open Empire Modifiers to view the programme's estimated completion date.

**Condition** (this text is used if):

- Country flag *"naval_shipyards_constructing"* is set

## Description variant 4 of 5

Following the devastating attack on the Utopia Planitia Fleet Yards our services are currently unavailable. Please initiate repairs at the early convenience in order to bring the fleet yards back online.

**Condition** (this text is used if):

- Country flag *"utopia_destroyed"* is set

## Description variant 5 of 5

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the Chief Engineer of the Confederacy Corps Advanced Starship Design Bureau (CCASDB) here at the Utopia Planitia Fleet Yards. The Design Bureau is here to work on advanced starship designs and allows the commission of our new Flagships and other vessels with advanced technology designed to give humanity the power to crush our enemies.

How can the Design Bureau assist you today?

**Condition** (this text is used if):

- Country flag *"confederacy_of_earth"* is set

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"naval_shipyards_diplomacy_engaged"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **Create a new leader:**
    - Class: Commander
    - Name:
    - +1 Skill
    - Species: Owner Species
    - **Traits:**
      - Trait: Engineer
      - Trait: Utopia Planitia Engineer
    - **Effect:**
      - Recruitable: **no**
      - Hero Recruit Message: **yes**
  - **The newly created leader:**
    - Remember this as target *"utopia_leader"*
    - Set leader flag *"utopia_leader"*
- Set country flag *"naval_shipyards_diplomacy_engaged"*

## Options (8)

1. What is the role of the ASDB?
2. What type of Flagships can we build?
3. Display Available Flagships.
4. Display Available Starship Designs.
5. Display Available Civilian Designs.
6. Decommission?
7. Decommission Flagships.
8. Goodbye.

## Option 1 of 8: What is the role of the ASDB?

Button text key: `STH_shipyards.10.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** This facility brings together the greatest minds across \[Root.GetName\] you can set a research focus or even research rare technologies.
- Custom Gui: Enclave Curator Option

## Option 2 of 8: What type of Flagships can we build?

Button text key: `STH_shipyards.10.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"terran_empire"* is set

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We can design our flagship to be science or military focused. Science Flagships can survey targets, whilst military variants have higher firepower. The Design Bureau can undertake only one advanced commission at a time; when a programme is active, its expected completion date is shown in Empire Modifiers.
- Custom Gui: Enclave Curator Option

## Option 3 of 8: Display Available Flagships.

Button text key: `STH_shipyards.10.c`

### Requires

The option can only be picked if:

- **Not:** Country flag *"naval_shipyards_constructing"* is set
- **Hidden Trigger:**
  - **Not:** Country flag *"utopia_destroyed"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.100](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md)

### Triggers events

- [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`)

## Option 4 of 8: Display Available Starship Designs.

Button text key: `STH_shipyards.10.d`

### Requires

The option can only be picked if:

- **Not:** Country flag *"naval_shipyards_constructing"* is set
- **Hidden Trigger:**
  - **Not:** Country flag *"utopia_destroyed"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.29](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md)

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)

## Option 5 of 8: Display Available Civilian Designs.

Button text key: `STH_shipyards.10.e`

### Requires

The option can only be picked if:

- **Not:** Country flag *"naval_shipyards_constructing"* is set
- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"utopia_destroyed"* is set
    - Country flag *"terran_empire"* is set

### Shows if

The option is only shown if:

- **Hidden Trigger:**
  - **Not:** Country flag *"terran_empire"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.300](https://www.stnewhorizons.org/ai/events/STH_shipyards.300.md)

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.300.md) (`STH_shipyards.300`)

## Option 6 of 8: Decommission?

Button text key: `STH_shipyards.10.f`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New designs are unlocked when the class of starship is available to design; we will notify you when a new design is available. To advance to your next Flagship, set the current design to decommissioned and then disband that flagship to make the next design available to build. A grey retirement option means that specific flagship is not currently in service or has already been decommissioned. Caution: Losing an advanced ship in combat will have a negative impact on morale across Starfleet.
- Custom Gui: Enclave Curator Option

## Option 7 of 8: Decommission Flagships.

Button text key: `STH_shipyards.10.g`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.20](https://www.stnewhorizons.org/ai/events/STH_shipyards.20.md)

### Triggers events

- [Flagship Retirement](https://www.stnewhorizons.org/ai/events/STH_shipyards.20.md) (`STH_shipyards.20`)

## Option 8 of 8: Goodbye.

Button text key: `STH_naval_museum.1000.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"utopia_leader"* is set
    - **Kill leader:**
      - Show Notification: **no**

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

## Triggered By (15)

Events that fire this event:

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 15 "Utopia Planitia Menu."
- [`STH_shipyards.1`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1.md) - via its own effects (not a specific option)
- [Flagship Retirement](https://www.stnewhorizons.org/ai/events/STH_shipyards.20.md) (`STH_shipyards.20`) - via option 9 "Back."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) - via option 5 "Back."
- [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`) - via option 10 "Back."
- [NX-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.101.md) (`STH_shipyards.101`) - via option 3 "Back."
- [Constitution-Class Cruiser](https://www.stnewhorizons.org/ai/events/STH_shipyards.120.md) (`STH_shipyards.120`) - via option 3 "Back."
- [Excelsior-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.130.md) (`STH_shipyards.130`) - via option 3 "Back."
- [Constitution II-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.133.md) (`STH_shipyards.133`) - via option 3 "Back."
- [Ambassador-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.140.md) (`STH_shipyards.140`) - via option 3 "Back."
- [Galaxy-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.150.md) (`STH_shipyards.150`) - via option 3 "Back."
- [Sovereign-Class Assault Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.160.md) (`STH_shipyards.160`) - via option 3 "Back."
- [Odyssey-Class Command Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.163.md) (`STH_shipyards.163`) - via option 2 "Back."
- [To Boldly Go...](https://www.stnewhorizons.org/ai/events/STH_shipyards.170.md) (`STH_shipyards.170`) - via option 4 "Back."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.300.md) (`STH_shipyards.300`) - via option 5 "Back."

## Triggers (4)

Events this event fires:

- [Flagship Retirement](https://www.stnewhorizons.org/ai/events/STH_shipyards.20.md) (`STH_shipyards.20`) - from option 7
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) - from option 4
- [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`) - from option 3
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.300.md) (`STH_shipyards.300`) - from option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) <- **this event**

## Flags set by this event

`naval_shipyards_diplomacy_engaged`, `utopia_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
