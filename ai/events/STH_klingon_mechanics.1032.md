# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1032`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1032](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1032)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1032.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

There are a number of ways we may appeal to \[fromFaction.Leader.GetName\] of the \[From.GetName\] and \[fromfromFaction.Leader.GetName\] of the \[FromFrom.GetName\] to end their feud.

Influence and honours can be granted to both, or else resources can be promised. Alternatively, a public appeal to their duty to the \[Root.GetName\] may be enough.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Pop Faction:**
  - **Where:**
    - Is Great House Faction: **yes**
    - **The root scope:**
      - **The source:**
        - Country flag *"houseCountry:@prevprev"* is set
  - Remember this as target *"fromFaction"*
- **Every Pop Faction:**
  - **Where:**
    - Is Great House Faction: **yes**
    - **The root scope:**
      - **The source's source:**
        - Country flag *"houseCountry:@prevprev"* is set
  - Remember this as target *"fromfromFaction"*

## Options (4)

1. Bestow honours.
2. Provide resources.
3. Appeal to their patriotism.
4. Back.

## Option 1 of 4: Bestow honours.

Button text key: `STH_klingon_mechanics.1032.a`

### Effects

- Custom Gui: STH Yellow Option
- **If the following is true:**
  - **Any one of:**
    - **FROM:**
      - Owned planets: at least 3
    - **FROMFROM:**
      - Owned planets: at least 3
  - **All of:**
    - **The owner:**
      - Has Influence: Amount: at least 600
- **Then do:**
  - **The owner:**
    - Colossal Fixed Influence Cost: **yes**
- **Otherwise, if:**
  - **Any one of:**
    - **FROM:**
      - Owned planets: at least 1
    - **FROMFROM:**
      - Owned planets: at least 1
  - **The owner:**
    - Has Influence: Amount: at least 400
- **Then do:**
  - **The owner:**
    - Massive Fixed Influence Cost: **yes**
- **Otherwise, if:**
  - **Any one of:**
    - **FROM:**
      - Owned planets: fewer than 1
    - **FROMFROM:**
      - Owned planets: fewer than 1
  - **The owner:**
    - Has Influence: Amount: at least 250
- **Then do:**
  - **The owner:**
    - Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Trigger event [STH_klingon_mechanics.1033](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1033.md)
    - **5:**
      - Trigger event [STH_klingon_mechanics.1034](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1034.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1033.md) (`STH_klingon_mechanics.1033`)
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1034.md) (`STH_klingon_mechanics.1034`)

## Option 2 of 4: Provide resources.

Button text key: `STH_klingon_mechanics.1032.b`

### Effects

- Custom Gui: STH Yellow Option
- **If the following is true:**
  - **Any one of:**
    - **FROM:**
      - Owned planets: at least 3
    - **FROMFROM:**
      - Owned planets: at least 3
  - **The owner:**
    - Has Energy Credits: Amount: at least 600
- **Then do:**
  - **The owner:**
    - Large Fixed Energy Cost: **yes**
- **Otherwise, if:**
  - **Any one of:**
    - **FROM:**
      - Owned planets: at least 1
    - **FROMFROM:**
      - Owned planets: at least 1
  - **The owner:**
    - Has Energy Credits: Amount: at least 400
- **Then do:**
  - **The owner:**
    - Large Fixed Energy Cost: **yes**
- **Otherwise, if:**
  - **Any one of:**
    - **FROM:**
      - Owned planets: fewer than 1
    - **FROMFROM:**
      - Owned planets: fewer than 1
  - **The owner:**
    - Has Energy Credits: Amount: at least 250
- **Then do:**
  - **The owner:**
    - Gain Energy Credits -250
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_klingon_mechanics.1033](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1033.md)
    - **15:**
      - Trigger event [STH_klingon_mechanics.1034](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1034.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1033.md) (`STH_klingon_mechanics.1033`)
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1034.md) (`STH_klingon_mechanics.1034`)

## Option 3 of 4: Appeal to their patriotism.

Button text key: `STH_klingon_mechanics.1032.c`

### Requires

The option can only be picked if:

- Target "greatHouseCountry2" exists

### Shows if

The option is only shown if:

- Target "greatHouseCountry2" exists

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **15:**
      - Trigger event [STH_klingon_mechanics.1033](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1033.md)
    - **10:**
      - Trigger event [STH_klingon_mechanics.1034](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1034.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1033.md) (`STH_klingon_mechanics.1033`)
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1034.md) (`STH_klingon_mechanics.1034`)

## Option 4 of 4: Back.

Button text key: `STH_klingon_mechanics.1032.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1031](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1031.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1031.md) (`STH_klingon_mechanics.1031`)

## Triggered By (1)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1031.md) (`STH_klingon_mechanics.1031`) - via option 2 "Mediate the feud with the \[greatHouseCountry1.GetName\].", option 3 "Mediate the feud with the \[greatHouseCountry2.GetName\].", option 4 "Mediate the feud with the \[greatHouseCountry3.GetName\]."

## Triggers (3)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1031.md) (`STH_klingon_mechanics.1031`) - from option 4
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1033.md) (`STH_klingon_mechanics.1033`) - from option 1, option 2, option 3
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1034.md) (`STH_klingon_mechanics.1034`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1030.md) (`STH_klingon_mechanics.1030`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1031.md) (`STH_klingon_mechanics.1031`)
- depth 5: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1032.md) (`STH_klingon_mechanics.1032`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
