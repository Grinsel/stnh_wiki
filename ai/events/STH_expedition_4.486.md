# Three Year Mission 3: Trader Found

- **Type:** Event
- **ID:** `STH_expedition_4.486`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.486](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.486)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 3: Trader Found (text key `STH_expedition.84.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

We have been contacted by a local trader, who has a number of minerals they would be willing to trade with us.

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

- [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Three Year Mission 3: Trader Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.486.md) (`STH_expedition_4.486`) <- **this event**

## Flags set by this event

`sth_event_country`, `traderJoeCountry`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
