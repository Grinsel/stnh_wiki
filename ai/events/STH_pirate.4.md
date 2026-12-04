# Pirates Attack!

- **Type:** Event
- **ID:** `STH_pirate.4`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.4](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Pirates Attack! (text key `STH_pirate.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_gornPirates` ([image](https://www.stnewhorizons.org/pictures/gornPirates.webp))
- **Source file:** `STH_pirate_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We cannot allow innocents to go without rescue, lowering the shields in an attempt to beam as many crew members from the damaged transport as possible.

Sensors quickly pick up the ambush as it occurs, the attackers clearly waited for the shields to be lowered and launch a full scale assault against our ships.

**Condition** (this text is used if):

- Country flag *"attempt_rescue"* is set

## Description variant 2 of 2

Despite the transport crew being in danger of their life support failing, the Admiral cannot risk the lives of their own crew.

Sensors quickly pick up the ambush as it occurs, the attackers obviously grew impatient with waiting and have sent a smaller number of ships to engage our fleet.

**Condition** (this text is used if):

- **Not:** Country flag *"no_attempt_rescue"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"gorn_target_ship"* is set
  - Remember this as target *"gorn_target_ship"*
- **Create a new country:**
  - Name: Gorn Raiders
  - Type: Pirate
  - Species: Event Target:GornSpecies
  - Name List: Gorn
  - **Flag:**
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - black
      - black
      - null
      - null
  - **Effect:**
    - Remember this globally as target *"gorn_raiding_pirate_country"*
    - Set country flag *"gorn_raiding_pirate_country"*
    - Set country flag *"sth_event_country"*
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:GornSpecies
      - Name:
      - Skill:
      - **Effect:**
        - Remember this as target *"gorn_leader"*
    - **Set Faction Hostility:**
      - Become hostile towards yes
    - *Log: "gorn pirates created"*

## Options (2)

1. Red Alert.
2. Battle Stations.

## Option 1 of 2: Red Alert.

Button text key: `STH_pirate.4.a`

### Shows if

The option is only shown if:

- Country flag *"no_attempt_rescue"* is set

### Effects

- **Target "gorn raiding pirate country":**
  - **For every country:**
    - Establish Communications No Message: Prev
- **Target "gorn target ship.solar system":**
  - Remember this as target *"pirate_attack_system"*
- **Target "gorn raiding pirate country":**
  - **Randomly choose one of:**
    - **70:**
      - Spawn Small Gorn Raiders: **yes**
    - **30:**
      - Spawn Medium Gorn Raiders: **yes**

## Option 2 of 2: Battle Stations.

Button text key: `STH_pirate.4.b`

### Shows if

The option is only shown if:

- Country flag *"attempt_rescue"* is set

### Effects

- **Target "gorn target ship.solar system":**
  - Remember this as target *"pirate_attack_system"*
- **Target "gorn raiding pirate country":**
  - **Randomly choose one of:**
    - **70:**
      - Spawn Large Gorn Raiders: **yes**
    - **30:**
      - Spawn Medium Gorn Raiders: **yes**

## Triggered By (1)

Events that fire this event:

- [Transport under attack](https://www.stnewhorizons.org/ai/events/STH_pirate.3.md) (`STH_pirate.3`) - via option 1 "It is our duty to rescue those in trouble.", option 2 "Raise shields we must defend the ship."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Transport under attack](https://www.stnewhorizons.org/ai/events/STH_pirate.3.md) (`STH_pirate.3`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Transport under attack](https://www.stnewhorizons.org/ai/events/STH_pirate.3.md) (`STH_pirate.3`)
- depth 1: [Pirates Attack!](https://www.stnewhorizons.org/ai/events/STH_pirate.4.md) (`STH_pirate.4`) <- **this event**
- depth 1: [`STH_pirate.7`](https://www.stnewhorizons.org/ai/events/STH_pirate.7.md)

## Flags set by this event

`gorn_raiding_pirate_country`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
