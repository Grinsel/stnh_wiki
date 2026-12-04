# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1041`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1041](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1041)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1041.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

What size contribution do you wish to make to the militias?

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Options (4)

1. Small contribution.
2. Moderate contribution.
3. Large contribution.
4. Back.

## Option 1 of 4: Small contribution.

Button text key: `STH_klingon_mechanics.1041.a`

**Tooltip:** *Contribute a small amount of Minerals to the House in order to bolster future ship construction.* (key `STH_klingon_mechanics.1041.a.tooltip`)

### Requires

The option can only be picked if:

- Has Small Resources House Levies: **yes**

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **Repeat while:**
    - `count = 10`
    - **Random Subject:**
      - **Where:**
        - Is Great House Country: **yes**
      - Add Resources House Levies: **yes**

## Option 2 of 4: Moderate contribution.

Button text key: `STH_klingon_mechanics.1041.b`

**Tooltip:** *Contribute a moderate amount of Minerals to the House in order to bolster future ship construction.* (key `STH_klingon_mechanics.1041.b.tooltip`)

### Requires

The option can only be picked if:

- Has Medium Resources House Levies: **yes**

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **Repeat while:**
    - `count = 20`
    - **Random Subject:**
      - **Where:**
        - Is Great House Country: **yes**
      - Add Resources House Levies: **yes**

## Option 3 of 4: Large contribution.

Button text key: `STH_klingon_mechanics.1041.c`

**Tooltip:** *Contribute a large amount of Minerals to the House in order to bolster future ship construction.* (key `STH_klingon_mechanics.1041.c.tooltip`)

### Requires

The option can only be picked if:

- Has Large Resources House Levies: **yes**

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **Repeat while:**
    - `count = 40`
    - **Random Subject:**
      - **Where:**
        - Is Great House Country: **yes**
      - Add Resources House Levies: **yes**

## Option 4 of 4: Back.

Button text key: `STH_klingon_mechanics.1041.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1040](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1040.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1040.md) (`STH_klingon_mechanics.1040`)

## Triggers (1)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1040.md) (`STH_klingon_mechanics.1040`) - from option 4

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1040.md) (`STH_klingon_mechanics.1040`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1041.md) (`STH_klingon_mechanics.1041`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
