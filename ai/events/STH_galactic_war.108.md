# Contact lost with remote relay station

- **Type:** Event
- **ID:** `STH_galactic_war.108`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.108](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Contact lost with remote relay station (text key `STH_galactic_war.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battle_binary_1` ([image](https://www.stnewhorizons.org/pictures/battle_of_the_binary_1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

One of our long range relay stations in the Eagle-12 system has stopped reporting in. The relay is orbitting a binary star system with some extreme conditions as the two stars clash and form new worlds. The Starfleet Corp of Engineers believe the station has probably suffered a technical malfunction and are requesting a ship be sent to bring the station back online.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"binary_stars_federation"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Light Of Kahless
  - Remember this as target *"light_of_kahless_destination"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Set Timed Leader Flag:**
    - Flag: Battle Binary Leader 1
    - `days = 5`
  - Remember this as target *"battle_binary_leader_1"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - **Not:** Leader flag *"battle_binary_leader_1"* is set
  - **Set Timed Leader Flag:**
    - Flag: Battle Binary Leader 2
    - `days = 5`
  - Remember this as target *"battle_binary_leader_2"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - **None of these:**
      - Leader flag *"battle_binary_leader_1"* is set
      - Leader flag *"battle_binary_leader_2"* is set
  - **Set Timed Leader Flag:**
    - Flag: Battle Binary Leader 3
    - `days = 5`
  - Remember this as target *"battle_binary_leader_3"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - Has Total Skill: more than 3
    - **None of these:**
      - Leader flag *"battle_binary_leader_1"* is set
      - Leader flag *"battle_binary_leader_2"* is set
      - Leader flag *"battle_binary_leader_3"* is set
  - **Set Timed Leader Flag:**
    - Flag: Battle Binary Leader 4
    - `days = 5`
  - Remember this as target *"battle_binary_leader_4"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - Has Total Skill: fewer than 2
    - **None of these:**
      - Leader flag *"battle_binary_leader_1"* is set
      - Leader flag *"battle_binary_leader_2"* is set
      - Leader flag *"battle_binary_leader_3"* is set
      - Leader flag *"battle_binary_leader_4"* is set
  - **Set Timed Leader Flag:**
    - Flag: Battle Binary Leader 5
    - `days = 5`
  - Remember this as target *"battle_binary_leader_5"*

## Options (11)

1. Dispatch \[battle_binary_leader_1.GetName\].
2. Dispatch \[battle_binary_leader_2.GetName\].
3. Dispatch \[battle_binary_leader_3.GetName\].
4. Dispatch \[battle_binary_leader_4.GetName\].
5. Dispatch \[battle_binary_leader_5.GetName\].
6. Dispatch \[battle_binary_leader_1.GetName\].
7. Dispatch \[battle_binary_leader_2.GetName\].
8. Dispatch \[battle_binary_leader_3.GetName\].
9. Dispatch \[battle_binary_leader_4.GetName\].
10. Dispatch \[battle_binary_leader_5.GetName\].
11. Dispatch Leader.

## Option 1 of 11: Dispatch \[battle_binary_leader_1.GetName\].

Button text key: `STH_galactic_war.108.a`

### Shows if

The option is only shown if:

- Target "battle binary leader 1" exists
- **Any System:**
  - Star flag *"binary_stars"* is set
  - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_1"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- **Enable special project:**
  - Name: Investigate missing relay station
  - Location: Event Target:Light Of Kahless Destination

### Flags set

`battle_binary_leader_selected`

## Option 2 of 11: Dispatch \[battle_binary_leader_2.GetName\].

Button text key: `STH_galactic_war.108.b`

### Shows if

The option is only shown if:

- Is player-controlled
- Target "battle binary leader 2" exists
- **Any System:**
  - Star flag *"binary_stars"* is set
  - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_2"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- **Enable special project:**
  - Name: Investigate missing relay station
  - Location: Event Target:Light Of Kahless Destination

### Flags set

`battle_binary_leader_selected`

## Option 3 of 11: Dispatch \[battle_binary_leader_3.GetName\].

Button text key: `STH_galactic_war.108.c`

### Shows if

The option is only shown if:

- Is player-controlled
- Target "battle binary leader 3" exists
- **Any System:**
  - Star flag *"binary_stars"* is set
  - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_3"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- **Enable special project:**
  - Name: Investigate missing relay station
  - Location: Event Target:Light Of Kahless Destination

### Flags set

`battle_binary_leader_selected`

## Option 4 of 11: Dispatch \[battle_binary_leader_4.GetName\].

Button text key: `STH_galactic_war.108.d`

### Shows if

The option is only shown if:

- Is player-controlled
- Target "battle binary leader 4" exists
- **Any System:**
  - Star flag *"binary_stars"* is set
  - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_4"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- **Enable special project:**
  - Name: Investigate missing relay station
  - Location: Event Target:Light Of Kahless Destination

### Flags set

`battle_binary_leader_selected`

## Option 5 of 11: Dispatch \[battle_binary_leader_5.GetName\].

Button text key: `STH_galactic_war.108.e`

### Shows if

The option is only shown if:

- Is player-controlled
- Target "battle binary leader 5" exists
- **Any System:**
  - Star flag *"binary_stars"* is set
  - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_5"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- **Enable special project:**
  - Name: Investigate missing relay station
  - Location: Event Target:Light Of Kahless Destination

### Flags set

`battle_binary_leader_selected`

## Option 6 of 11: Dispatch \[battle_binary_leader_1.GetName\].

Button text key: `STH_galactic_war.108.a`

### Shows if

The option is only shown if:

- Is player-controlled
- Target "battle binary leader 1" exists
- **None of the following:**
  - **Any System:**
    - Star flag *"binary_stars"* is set
    - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_1"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- Trigger event [STH_galactic_war.109](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) after 20 days (random delay up to 5 days)

### Triggers events

- [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)

### Flags set

`battle_binary_leader_selected`

## Option 7 of 11: Dispatch \[battle_binary_leader_2.GetName\].

Button text key: `STH_galactic_war.108.b`

### Shows if

The option is only shown if:

- Is player-controlled
- Target "battle binary leader 2" exists
- **None of the following:**
  - **Any System:**
    - Star flag *"binary_stars"* is set
    - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_2"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- Trigger event [STH_galactic_war.109](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) after 20 days (random delay up to 5 days)

### Triggers events

- [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)

### Flags set

`battle_binary_leader_selected`

## Option 8 of 11: Dispatch \[battle_binary_leader_3.GetName\].

Button text key: `STH_galactic_war.108.c`

### Shows if

The option is only shown if:

- Is player-controlled
- Target "battle binary leader 3" exists
- **None of the following:**
  - **Any System:**
    - Star flag *"binary_stars"* is set
    - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_3"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- Trigger event [STH_galactic_war.109](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) after 20 days (random delay up to 5 days)

### Triggers events

- [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)

### Flags set

`battle_binary_leader_selected`

## Option 9 of 11: Dispatch \[battle_binary_leader_4.GetName\].

Button text key: `STH_galactic_war.108.d`

### Shows if

The option is only shown if:

- Is player-controlled
- Target "battle binary leader 4" exists
- **None of the following:**
  - **Any System:**
    - Star flag *"binary_stars"* is set
    - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_4"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- Trigger event [STH_galactic_war.109](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) after 20 days (random delay up to 5 days)

### Triggers events

- [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)

### Flags set

`battle_binary_leader_selected`

## Option 10 of 11: Dispatch \[battle_binary_leader_5.GetName\].

Button text key: `STH_galactic_war.108.e`

### Shows if

The option is only shown if:

- Is player-controlled
- Target "battle binary leader 5" exists
- **None of the following:**
  - **Any System:**
    - Star flag *"binary_stars"* is set
    - Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"battle_binary_leader_5"* is set
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
  - Gain trait: **Committed**
- Trigger event [STH_galactic_war.109](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) after 20 days (random delay up to 5 days)

### Triggers events

- [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)

### Flags set

`battle_binary_leader_selected`

## Option 11 of 11: Dispatch Leader.

Button text key: `STH_galactic_war.108.ai`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - Set leader flag *"battle_binary_leader_selected"*
  - Remember this globally as target *"battle_binary_leader_selected"*
  - Gain trait: **Repair Mission**
- Trigger event [STH_galactic_war.109](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) after 20 days (random delay up to 5 days)

### Triggers events

- [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)

### Flags set

`battle_binary_leader_selected`

## Triggered By (2)

Events that fire this event:

- [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md) - via its own effects (not a specific option)
- [`STH_galactic_war.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`) - from option 6, option 7, option 8, option 9, option 10, option 11

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`) <- **this event**

## Flags set by this event

`battle_binary_leader_1`, `battle_binary_leader_2`, `battle_binary_leader_3`, `battle_binary_leader_4`, `battle_binary_leader_5`, `battle_binary_leader_selected`, `binary_stars_federation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
