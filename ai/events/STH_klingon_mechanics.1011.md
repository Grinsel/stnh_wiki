# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1011`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1011](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

The \[Root.GetName\] is not governed by tyrants, \[Root.GetRulerTitle\]. There is honour in allowing for an orderly succession from one house to another.

If you wish, you may nominate a successor should any command enough support.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Ensure Gin Tak TIn Exists: **yes**
- **Every Subject:**
  - **Where:**
    - Is Loyal Great House Country: **yes**
    - The leader exists
  - Remember this as target *"greatHouse4"*
- **Every Subject:**
  - **Where:**
    - Is Loyal Great House Country: **yes**
    - The leader exists
    - **None of these:**
      - Target "greatHouse4" exists AND Is the same as Target "greatHouse4"
  - Remember this as target *"greatHouse5"*
- **Every Subject:**
  - **Where:**
    - Is Loyal Great House Country: **yes**
    - The leader exists
    - **None of these:**
      - Target "greatHouse5" exists AND Is the same as Target "greatHouse5"
      - Target "greatHouse4" exists AND Is the same as Target "greatHouse4"
  - Remember this as target *"greatHouse6"*
- **Every Pop Faction:**
  - **Where:**
    - Is Great House Faction: **yes**
    - Support: more than 0.2
    - The leader exists
  - Remember this as target *"greatHouse1"*
- **Every Pop Faction:**
  - **Where:**
    - Is Great House Faction: **yes**
    - Support: more than 0.2
    - The leader exists
    - **None of these:**
      - Target "greatHouse1" exists AND Is the same as Target "greatHouse1"
  - Remember this as target *"greatHouse2"*
- **Every Pop Faction:**
  - **Where:**
    - Is Great House Faction: **yes**
    - Support: more than 0.2
    - The leader exists
    - **None of these:**
      - Target "greatHouse1" exists AND Is the same as Target "greatHouse1"
      - Target "greatHouse2" exists AND Is the same as Target "greatHouse2"
  - Remember this as target *"greatHouse3"*
- **Every Subject:**
  - **Where:**
    - Is Loyal Great House Country: **yes**
    - The leader exists
  - Remember this as target *"greatHouse4"*

## Options (7)

1. Nominate \[greatHouse4.GetName\].
2. Nominate \[greatHouse5.GetName\].
3. Nominate \[greatHouse6.GetName\].
4. Nominate \[greatHouse1.GetName\].
5. Nominate \[greatHouse2.GetName\].
6. Nominate \[greatHouse3.GetName\].
7. Back.

## Option 1 of 7: Nominate \[greatHouse4.GetName\].

Button text key: `STH_klingon_mechanics.1011.d`

### Requires

The option can only be picked if:

- Target "greatHouse4" exists
- **None of the following:**
  - **Target "greatHouse4.leader":**
    - Is the same as The root scope -> The leader

### Shows if

The option is only shown if:

- Target "greatHouse4" exists

### Effects

- **Response text:** I will make the necessary preparations. The succession ceremony will take place in a month.
- ***Behind the scenes:***
  - Set country flag *"recent_klingon_council_ruler"* (1800 days)
  - Trigger event [STH_klingon_mechanics.1012](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1012.md) after 30 days

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1012.md) (`STH_klingon_mechanics.1012`)

### Flags set

`recent_klingon_council_ruler`

## Option 2 of 7: Nominate \[greatHouse5.GetName\].

Button text key: `STH_klingon_mechanics.1011.e`

### Requires

The option can only be picked if:

- Target "greatHouse5" exists
- **None of the following:**
  - **Target "greatHouse5.leader":**
    - Is the same as The root scope -> The leader

### Shows if

The option is only shown if:

- Target "greatHouse5" exists

### Effects

- **Response text:** I will make the necessary preparations. The succession ceremony will take place in a month.
- ***Behind the scenes:***
  - Set country flag *"recent_klingon_council_ruler"* (1800 days)
  - Trigger event [STH_klingon_mechanics.1012](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1012.md) after 30 days

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1012.md) (`STH_klingon_mechanics.1012`)

### Flags set

`recent_klingon_council_ruler`

## Option 3 of 7: Nominate \[greatHouse6.GetName\].

Button text key: `STH_klingon_mechanics.1011.f`

### Requires

The option can only be picked if:

- Target "greatHouse6" exists
- **None of the following:**
  - **Target "greatHouse6.leader":**
    - Is the same as The root scope -> The leader

### Shows if

The option is only shown if:

- Target "greatHouse6" exists

### Effects

- **Response text:** I will make the necessary preparations. The succession ceremony will take place in a month.
- ***Behind the scenes:***
  - Set country flag *"recent_klingon_council_ruler"* (1800 days)
  - Trigger event [STH_klingon_mechanics.1012](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1012.md) after 30 days

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1012.md) (`STH_klingon_mechanics.1012`)

### Flags set

`recent_klingon_council_ruler`

## Option 4 of 7: Nominate \[greatHouse1.GetName\].

Button text key: `STH_klingon_mechanics.1011.a`

### Requires

The option can only be picked if:

- Target "greatHouse1" exists
- **None of the following:**
  - **Target "greatHouse1.leader":**
    - Is the same as The root scope -> The leader

### Shows if

The option is only shown if:

- Target "greatHouse1" exists

### Effects

- **Response text:** I will make the necessary preparations. The succession ceremony will take place in a month.
- ***Behind the scenes:***
  - Set country flag *"recent_klingon_council_ruler"* (1800 days)
  - Trigger event [STH_klingon_mechanics.1013](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1013.md) after 30 days

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1013.md) (`STH_klingon_mechanics.1013`)

### Flags set

`recent_klingon_council_ruler`

## Option 5 of 7: Nominate \[greatHouse2.GetName\].

Button text key: `STH_klingon_mechanics.1011.b`

### Requires

The option can only be picked if:

- Target "greatHouse2" exists
- **None of the following:**
  - **Target "greatHouse2.leader":**
    - Is the same as The root scope -> The leader

### Shows if

The option is only shown if:

- Target "greatHouse2" exists

### Effects

- **Response text:** I will make the necessary preparations. The succession ceremony will take place in a month.
- ***Behind the scenes:***
  - Set country flag *"recent_klingon_council_ruler"* (1800 days)
  - Trigger event [STH_klingon_mechanics.1013](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1013.md) after 30 days

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1013.md) (`STH_klingon_mechanics.1013`)

### Flags set

`recent_klingon_council_ruler`

## Option 6 of 7: Nominate \[greatHouse3.GetName\].

Button text key: `STH_klingon_mechanics.1011.c`

### Requires

The option can only be picked if:

- Target "greatHouse3" exists
- **None of the following:**
  - **Target "greatHouse3.leader":**
    - Is the same as The root scope -> The leader

### Shows if

The option is only shown if:

- Target "greatHouse3" exists

### Effects

- **Response text:** I will make the necessary preparations. The succession ceremony will take place in a month.
- ***Behind the scenes:***
  - Set country flag *"recent_klingon_council_ruler"* (1800 days)
  - Trigger event [STH_klingon_mechanics.1013](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1013.md) after 30 days

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1013.md) (`STH_klingon_mechanics.1013`)

### Flags set

`recent_klingon_council_ruler`

## Option 7 of 7: Back.

Button text key: `STH_klingon_mechanics.1011.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## Triggers (3)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 7
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1012.md) (`STH_klingon_mechanics.1012`) - from option 1, option 2, option 3
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1013.md) (`STH_klingon_mechanics.1013`) - from option 4, option 5, option 6

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1011.md) (`STH_klingon_mechanics.1011`) <- **this event**

## Flags set by this event

`recent_klingon_council_ruler`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
