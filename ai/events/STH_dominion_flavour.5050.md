# We shall find scientists who can...

- **Type:** Event
- **ID:** `STH_dominion_flavour.5050`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5050](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** We shall find scientists who can... (text key `STH_dominion_flavour.5050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Founders expect only the best from it's leadership and we have identified the following leaders as falling well below our high standards. By ridding ourselves of this chaff, it shall bring rise to challenge and a better class of scientist.

The following leaders have been flagged as the weakest in their field

\[dominion_chaff_leader_1.GetName\]

\[dominion_chaff_leader_2.GetName\]

\[dominion_chaff_leader_3.GetName\]

\[dominion_chaff_leader_4.GetName\].

Removing these leaders wll grant us a smaller pool of better leaders, with a greater incentive to perform.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set
- Has ascension perk **Wheat from the Chaff**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - Has Total Skill: at most 2
    - **None of the following:**
      - **The species:**
        - Species class is **Morphogenic**
  - **Set Timed Leader Flag:**
    - Flag: Dominion Chaff Leader 1
    - `days = 10`
  - Remember this as target *"dominion_chaff_leader_1"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - Has Total Skill: at most 2
    - **None of the following:**
      - **The species:**
        - Species class is **Morphogenic**
    - **None of these:**
      - Leader flag *"dominion_chaff_leader_1"* is set
      - Leader flag *"dominion_chaff_leader_3"* is set
      - Leader flag *"dominion_chaff_leader_4"* is set
  - **Set Timed Leader Flag:**
    - Flag: Dominion Chaff Leader 2
    - `days = 10`
  - Remember this as target *"dominion_chaff_leader_2"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - Has Total Skill: at most 2
    - **None of the following:**
      - **The species:**
        - Species class is **Morphogenic**
    - **None of these:**
      - Leader flag *"dominion_chaff_leader_1"* is set
      - Leader flag *"dominion_chaff_leader_2"* is set
      - Leader flag *"dominion_chaff_leader_4"* is set
  - **Set Timed Leader Flag:**
    - Flag: Dominion Chaff Leader 3
    - `days = 10`
  - Remember this as target *"dominion_chaff_leader_3"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - Has Total Skill: at most 2
    - **None of the following:**
      - **The species:**
        - Species class is **Morphogenic**
    - **None of these:**
      - Leader flag *"dominion_chaff_leader_1"* is set
      - Leader flag *"dominion_chaff_leader_2"* is set
      - Leader flag *"dominion_chaff_leader_3"* is set
  - **Set Timed Leader Flag:**
    - Flag: Dominion Chaff Leader 4
    - `days = 10`
  - Remember this as target *"dominion_chaff_leader_4"*

## Options (4)

1. Remove \[dominion_chaff_leader_1.GetName\] \[dominion_chaff_leader_2.GetName\].
2. Remove \[dominion_chaff_leader_1.GetName\] \[dominion_chaff_leader_2.GetName\] \[dominion_chaff_leader_3.GetName\].
3. Remove \[dominion_chaff_leader_1.GetName\] \[dominion_chaff_leader_2.GetName\] \[dominion_chaff_leader_3.GetName\] \[dominion_chaff_leader_4.GetName\].
4. Back.

## Option 1 of 4: Remove \[dominion_chaff_leader_1.GetName\] \[dominion_chaff_leader_2.GetName\].

Button text key: `STH_dominion_flavour.5050.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 100
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 200
- Target "dominion chaff leader 1" exists
- Target "dominion chaff leader 2" exists

### Shows if

The option is only shown if:

- Target "dominion chaff leader 1" exists
- Target "dominion chaff leader 2" exists

### Effects

- Gain Influence -100, Energy Credits -200
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dominion_chaff_leader_1"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dominion_chaff_leader_2"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - +4 Skill
- **The newly created leader:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - **Randomly choose one of:**
        - **10:**
          - Gain trait: **Expertise: Biology**
        - **10:**
          - Gain trait: **Genius: Biology**
        - **10:**
          - Gain trait: **Expertise: Statecraft**
        - **10:**
          - Gain trait: **Genius: Statecraft**
        - **10:**
          - Gain trait: **Expertise: Propulsion**
        - **10:**
          - Gain trait: **Genius: Propulsion**
        - **10:**
          - Gain trait: **Expertise: Voidcraft**
        - **10:**
          - Gain trait: **Genius: The Unknown**
        - **10:**
          - Gain trait: **Expertise: Particles**
        - **10:**
          - Gain trait: **Genius: Particles**
        - **10:**
          - Gain trait: **Expertise: Computing**
        - **10:**
          - Gain trait: **Genius: Computing and Synthetics**
        - **10:**
          - Gain trait: **Expertise: Field Manipulation**
        - **10:**
          - Gain trait: **Genius: Field Manipulation**

## Option 2 of 4: Remove \[dominion_chaff_leader_1.GetName\] \[dominion_chaff_leader_2.GetName\] \[dominion_chaff_leader_3.GetName\].

Button text key: `STH_dominion_flavour.5050.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 150
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 300
- Target "dominion chaff leader 1" exists
- Target "dominion chaff leader 2" exists
- Target "dominion chaff leader 3" exists

### Shows if

The option is only shown if:

- Target "dominion chaff leader 1" exists
- Target "dominion chaff leader 2" exists
- Target "dominion chaff leader 3" exists

### Effects

- Gain Influence -150, Energy Credits -300
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dominion_chaff_leader_1"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dominion_chaff_leader_2"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dominion_chaff_leader_3"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - +4 Skill
- **The newly created leader:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - **Randomly choose one of:**
        - **10:**
          - Gain trait: **Expertise: Biology**
        - **10:**
          - Gain trait: **Genius: Biology**
        - **10:**
          - Gain trait: **Expertise: Statecraft**
        - **10:**
          - Gain trait: **Genius: Statecraft**
        - **10:**
          - Gain trait: **Expertise: Propulsion**
        - **10:**
          - Gain trait: **Genius: Propulsion**
        - **10:**
          - Gain trait: **Expertise: Voidcraft**
        - **10:**
          - Gain trait: **Genius: The Unknown**
        - **10:**
          - Gain trait: **Expertise: Particles**
        - **10:**
          - Gain trait: **Genius: Particles**
        - **10:**
          - Gain trait: **Expertise: Computing**
        - **10:**
          - Gain trait: **Genius: Computing and Synthetics**
        - **10:**
          - Gain trait: **Expertise: Field Manipulation**
        - **10:**
          - Gain trait: **Genius: Field Manipulation**
- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - +4 Skill
- **The newly created leader:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - **Randomly choose one of:**
        - **10:**
          - Gain trait: **Expertise: Biology**
        - **10:**
          - Gain trait: **Genius: Biology**
        - **10:**
          - Gain trait: **Expertise: Statecraft**
        - **10:**
          - Gain trait: **Genius: Statecraft**
        - **10:**
          - Gain trait: **Expertise: Propulsion**
        - **10:**
          - Gain trait: **Genius: Propulsion**
        - **10:**
          - Gain trait: **Expertise: Voidcraft**
        - **10:**
          - Gain trait: **Genius: The Unknown**
        - **10:**
          - Gain trait: **Expertise: Particles**
        - **10:**
          - Gain trait: **Genius: Particles**
        - **10:**
          - Gain trait: **Expertise: Computing**
        - **10:**
          - Gain trait: **Genius: Computing and Synthetics**
        - **10:**
          - Gain trait: **Expertise: Field Manipulation**
        - **10:**
          - Gain trait: **Genius: Field Manipulation**

## Option 3 of 4: Remove \[dominion_chaff_leader_1.GetName\] \[dominion_chaff_leader_2.GetName\] \[dominion_chaff_leader_3.GetName\] \[dominion_chaff_leader_4.GetName\].

Button text key: `STH_dominion_flavour.5050.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 200
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 400
- Target "dominion chaff leader 1" exists
- Target "dominion chaff leader 2" exists
- Target "dominion chaff leader 3" exists
- Target "dominion chaff leader 4" exists

### Shows if

The option is only shown if:

- Target "dominion chaff leader 1" exists
- Target "dominion chaff leader 2" exists
- Target "dominion chaff leader 3" exists
- Target "dominion chaff leader 4" exists

### Effects

- Gain Influence -200, Energy Credits -400
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dominion_chaff_leader_1"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dominion_chaff_leader_2"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dominion_chaff_leader_3"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dominion_chaff_leader_4"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - +4 Skill
- **The newly created leader:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - **Randomly choose one of:**
        - **10:**
          - Gain trait: **Expertise: Biology**
        - **10:**
          - Gain trait: **Genius: Biology**
        - **10:**
          - Gain trait: **Expertise: Statecraft**
        - **10:**
          - Gain trait: **Genius: Statecraft**
        - **10:**
          - Gain trait: **Expertise: Propulsion**
        - **10:**
          - Gain trait: **Genius: Propulsion**
        - **10:**
          - Gain trait: **Expertise: Voidcraft**
        - **10:**
          - Gain trait: **Genius: The Unknown**
        - **10:**
          - Gain trait: **Expertise: Particles**
        - **10:**
          - Gain trait: **Genius: Particles**
        - **10:**
          - Gain trait: **Expertise: Computing**
        - **10:**
          - Gain trait: **Genius: Computing and Synthetics**
        - **10:**
          - Gain trait: **Expertise: Field Manipulation**
        - **10:**
          - Gain trait: **Genius: Field Manipulation**
- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - +4 Skill
- **The newly created leader:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - **Randomly choose one of:**
        - **10:**
          - Gain trait: **Expertise: Biology**
        - **10:**
          - Gain trait: **Genius: Biology**
        - **10:**
          - Gain trait: **Expertise: Statecraft**
        - **10:**
          - Gain trait: **Genius: Statecraft**
        - **10:**
          - Gain trait: **Expertise: Propulsion**
        - **10:**
          - Gain trait: **Genius: Propulsion**
        - **10:**
          - Gain trait: **Expertise: Voidcraft**
        - **10:**
          - Gain trait: **Genius: The Unknown**
        - **10:**
          - Gain trait: **Expertise: Particles**
        - **10:**
          - Gain trait: **Genius: Particles**
        - **10:**
          - Gain trait: **Expertise: Computing**
        - **10:**
          - Gain trait: **Genius: Computing and Synthetics**
        - **10:**
          - Gain trait: **Expertise: Field Manipulation**
        - **10:**
          - Gain trait: **Genius: Field Manipulation**
- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - +5 Skill
- **The newly created leader:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - **Randomly choose one of:**
        - **10:**
          - Gain trait: **Expertise: Biology**
        - **10:**
          - Gain trait: **Genius: Biology**
        - **10:**
          - Gain trait: **Expertise: Statecraft**
        - **10:**
          - Gain trait: **Genius: Statecraft**
        - **10:**
          - Gain trait: **Expertise: Propulsion**
        - **10:**
          - Gain trait: **Genius: Propulsion**
        - **10:**
          - Gain trait: **Expertise: Voidcraft**
        - **10:**
          - Gain trait: **Genius: The Unknown**
        - **10:**
          - Gain trait: **Expertise: Particles**
        - **10:**
          - Gain trait: **Genius: Particles**
        - **10:**
          - Gain trait: **Expertise: Computing**
        - **10:**
          - Gain trait: **Genius: Computing and Synthetics**
        - **10:**
          - Gain trait: **Expertise: Field Manipulation**
        - **10:**
          - Gain trait: **Genius: Field Manipulation**

## Option 4 of 4: Back.

Button text key: `STH_dominion_flavour.5050.z`

### Effects

- Trigger event [STH_dominion_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)

## Triggered By (1)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 9 "Replace our Scientists."

## Triggers (1)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - from option 4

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [We shall find scientists who can...](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5050.md) (`STH_dominion_flavour.5050`) <- **this event**

## Flags set by this event

`dominion_chaff_leader_1`, `dominion_chaff_leader_2`, `dominion_chaff_leader_3`, `dominion_chaff_leader_4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
