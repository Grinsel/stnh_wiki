# Three Year Mission 1: Trader Found

- **Type:** Event
- **ID:** `STH_expedition_1.28`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.28](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Trader Found (text key `STH_expedition.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

We have been contacted by a local trader who has a number of minerals they would be willing to trade with us.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new species:**
  - Name: Unknown Alien
  - Class: Humanoid
  - Portrait:
  - Traits:
  - Namelist: MAM2
- **Create a new country:**
  - Name: Unknown Alien
  - Type: Altamid
  - Species: Last Created Species
  - Name List: MAM2
  - Flag:
  - **Effect:**
    - Set country flag *"sth_event_country"*
    - Set country flag *"traderJoeCountry"*
- **The newly created country:**
  - Remember this globally as target *"traderJoeCountry"*
  - **Create a new leader:**
    - Class: Commander
    - Species: Owner Species
    - Name:
    - +4 Skill
  - **The newly created leader:**
    - Remember this globally as target *"traderJoe"*

## Options (4)

1. Energy for Omega Molecule.
2. Minerals for Pergium.
3. Minerals for Alloys.
4. Nothing.

## Option 1 of 4: Energy for Omega Molecule.

Button text key: `STH_expedition.28.a`

### Effects

- Gain Latinum -5000, Omega Molecule +100
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"traderJoeCountry"* is set
    - Destroy country: yes

## Option 2 of 4: Minerals for Pergium.

Button text key: `STH_expedition.28.b`

### Effects

- Gain Latinum -4000, Minerals +5000
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"traderJoeCountry"* is set
    - Destroy country: yes

## Option 3 of 4: Minerals for Alloys.

Button text key: `STH_expedition.28.c`

### Effects

- Gain Minerals -1000, Alloys +5000
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"traderJoeCountry"* is set
    - Destroy country: yes

## Option 4 of 4: Nothing.

Button text key: `STH_expedition.28.d`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_1.7`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.7.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [`STH_expedition_1.7`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.7.md)
- depth 3: [Three Year Mission 1: Trader Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.28.md) (`STH_expedition_1.28`) <- **this event**

## Flags set by this event

`sth_event_country`, `traderJoeCountry`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
