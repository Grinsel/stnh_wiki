# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1504`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1504](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1504)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1504.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

Chancellor, our data from our Great Houses report that the following Houses do not currently own their own shipbuilding complex. This will severely limit their ability to support and defend the empire.

We should look to rectify this situation as soon as possible.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Count Controlled Ship:**
      - **Where:**
        - Ship size is **Great House Starbase**
      - Count: fewer than 1
  - Remember this as target *"klingon_house_missing_shipyards_1"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Count Controlled Ship:**
      - **Where:**
        - Ship size is **Great House Starbase**
      - Count: fewer than 1
    - **None of these:**
      - Target "klingon house missing shipyards 1" exists AND Is the same as Target "klingon house missing shipyards 1"
  - Remember this as target *"klingon_house_missing_shipyards_2"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Count Controlled Ship:**
      - **Where:**
        - Ship size is **Great House Starbase**
      - Count: fewer than 1
    - **None of these:**
      - Target "klingon house missing shipyards 1" exists AND Is the same as Target "klingon house missing shipyards 1"
      - Target "klingon house missing shipyards 2" exists AND Is the same as Target "klingon house missing shipyards 2"
  - Remember this as target *"klingon_house_missing_shipyards_3"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Count Controlled Ship:**
      - **Where:**
        - Ship size is **Great House Starbase**
      - Count: fewer than 1
    - **None of these:**
      - Target "klingon house missing shipyards 1" exists AND Is the same as Target "klingon house missing shipyards 1"
      - Target "klingon house missing shipyards 2" exists AND Is the same as Target "klingon house missing shipyards 2"
      - Target "klingon house missing shipyards 3" exists AND Is the same as Target "klingon house missing shipyards 3"
  - Remember this as target *"klingon_house_missing_shipyards_4"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Count Controlled Ship:**
      - **Where:**
        - Ship size is **Great House Starbase**
      - Count: fewer than 1
    - **None of these:**
      - Target "klingon house missing shipyards 1" exists AND Is the same as Target "klingon house missing shipyards 1"
      - Target "klingon house missing shipyards 2" exists AND Is the same as Target "klingon house missing shipyards 2"
      - Target "klingon house missing shipyards 3" exists AND Is the same as Target "klingon house missing shipyards 3"
      - Target "klingon house missing shipyards 4" exists AND Is the same as Target "klingon house missing shipyards 4"
  - Remember this as target *"klingon_house_missing_shipyards_5"*

## Options (5)

1. \[klingon_house_missing_shipyards_1.GetName\].
2. \[klingon_house_missing_shipyards_2.GetName\].
3. \[klingon_house_missing_shipyards_3.GetName\].
4. \[klingon_house_missing_shipyards_4.GetName\].
5. Back.

## Option 1 of 5: \[klingon_house_missing_shipyards_1.GetName\].

Button text key: `STH_klingon_mechanics.1504.a`

### Shows if

The option is only shown if:

- Target "klingon house missing shipyards 1" exists

### Effects

- **Target "klingon house missing shipyards 1":**
  - Set country flag *"klingon_house_missing_shipyards"* (3 days)
- Set country flag *"klingon_house_missing_shipyards_cooldown"* (600 days)
- Trigger event [STH_klingon_mechanics.1507](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md)

### Triggers events

- [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`)

### Flags set

`klingon_house_missing_shipyards`, `klingon_house_missing_shipyards_cooldown`

## Option 2 of 5: \[klingon_house_missing_shipyards_2.GetName\].

Button text key: `STH_klingon_mechanics.1504.b`

### Shows if

The option is only shown if:

- Target "klingon house missing shipyards 2" exists

### Effects

- **Target "klingon house missing shipyards 2":**
  - Set country flag *"klingon_house_missing_shipyards"* (3 days)
- Set country flag *"klingon_house_missing_shipyards_cooldown"* (600 days)
- Trigger event [STH_klingon_mechanics.1507](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md)

### Triggers events

- [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`)

### Flags set

`klingon_house_missing_shipyards`, `klingon_house_missing_shipyards_cooldown`

## Option 3 of 5: \[klingon_house_missing_shipyards_3.GetName\].

Button text key: `STH_klingon_mechanics.1504.c`

### Shows if

The option is only shown if:

- Target "klingon house missing shipyards 3" exists

### Effects

- **Target "klingon house missing shipyards 3":**
  - Set country flag *"klingon_house_missing_shipyards"* (3 days)
- Set country flag *"klingon_house_missing_shipyards_cooldown"* (600 days)
- Trigger event [STH_klingon_mechanics.1507](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md)

### Triggers events

- [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`)

### Flags set

`klingon_house_missing_shipyards`, `klingon_house_missing_shipyards_cooldown`

## Option 4 of 5: \[klingon_house_missing_shipyards_4.GetName\].

Button text key: `STH_klingon_mechanics.1504.d`

### Shows if

The option is only shown if:

- Target "klingon house missing shipyards 4" exists

### Effects

- **Target "klingon house missing shipyards 4":**
  - Set country flag *"klingon_house_missing_shipyards"* (3 days)
- Set country flag *"klingon_house_missing_shipyards_cooldown"* (600 days)
- Trigger event [STH_klingon_mechanics.1507](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md)

### Triggers events

- [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`)

### Flags set

`klingon_house_missing_shipyards`, `klingon_house_missing_shipyards_cooldown`

## Option 5 of 5: Back.

Button text key: `STH_klingon_mechanics.1504.z`

### Effects

- Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## Triggered By (1)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - via option 5 "Manage House Shipyards."

## Triggers (2)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 5
- [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1504.md) (`STH_klingon_mechanics.1504`) <- **this event**

## Flags set by this event

`klingon_house_missing_shipyards`, `klingon_house_missing_shipyards_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
