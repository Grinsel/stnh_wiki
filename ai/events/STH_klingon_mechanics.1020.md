# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1020`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1020](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

Many great warriors start and end their careers in the service of their house's militia rather than the Imperial fleet.

If properly compensated, these warriors would gladly earn honour for both their house and the \[Root.GetName\] itself.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **For any owned leader where:**
      - Is Stnh Commander: **yes**
  - Remember this as target *"greatHouseCountry1"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **For any owned leader where:**
      - Is Stnh Commander: **yes**
    - **None of these:**
      - Target "greatHouseCountry1" exists AND Is the same as Target "greatHouseCountry1"
  - Remember this as target *"greatHouseCountry2"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **For any owned leader where:**
      - Is Stnh Commander: **yes**
    - **None of these:**
      - Target "greatHouseCountry1" exists AND Is the same as Target "greatHouseCountry1"
      - Target "greatHouseCountry2" exists AND Is the same as Target "greatHouseCountry2"
  - Remember this as target *"greatHouseCountry3"*

## Options (5)

1. Refresh list.
2. Recruit a \[greatHouseCountry1.GetName\] warrior.
3. Recruit a \[greatHouseCountry2.GetName\] warrior.
4. Recruit a \[greatHouseCountry3.GetName\] warrior.
5. Back.

## Option 1 of 5: Refresh list.

Button text key: `STH_klingon_mechanics.1020.a`

### Shows if

The option is only shown if:

- Target "greatHouseCountry3" exists

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1020](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md) (`STH_klingon_mechanics.1020`)

## Option 2 of 5: Recruit a \[greatHouseCountry1.GetName\] warrior.

Button text key: `STH_klingon_mechanics.1020.b`

### Requires

The option can only be picked if:

- Target "greatHouseCountry1" exists

### Shows if

The option is only shown if:

- Target "greatHouseCountry1" exists

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1021](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`)

## Option 3 of 5: Recruit a \[greatHouseCountry2.GetName\] warrior.

Button text key: `STH_klingon_mechanics.1020.c`

### Requires

The option can only be picked if:

- Target "greatHouseCountry2" exists

### Shows if

The option is only shown if:

- Target "greatHouseCountry2" exists

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1021](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`)

## Option 4 of 5: Recruit a \[greatHouseCountry3.GetName\] warrior.

Button text key: `STH_klingon_mechanics.1020.d`

### Requires

The option can only be picked if:

- Target "greatHouseCountry3" exists

### Shows if

The option is only shown if:

- Target "greatHouseCountry3" exists

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1021](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`)

## Option 5 of 5: Back.

Button text key: `STH_klingon_mechanics.1020.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## Triggered By (2)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - via option 2 "Promote to the Imperial Navy."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md) (`STH_klingon_mechanics.1020`) - via option 1 "Refresh list."

## Triggers (3)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 5
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md) (`STH_klingon_mechanics.1020`) - from option 1
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`) - from option 2, option 3, option 4

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md) (`STH_klingon_mechanics.1020`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
