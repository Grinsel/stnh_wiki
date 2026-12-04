# Flagship 3-Year Mission: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_4.432`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.432](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.432)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission: Planet Survey (text key `STH_expedition.432.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cargoBay` ([image](https://www.stnewhorizons.org/pictures/cargoBay.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Our survey has uncovered rich veins of minerals and other rare resources scattered across the planet's surface. With no sentient lifeforms on the planet, we are free to claim the resources for ourselves, time to deploy the mining equipment and fill our cargo bays.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - +75 Add Experience

## Options (3)

1. Deploy the mining operation.
2. Deploy the mining operation.
3. Deploy the mining operation.

## Option 1 of 3: Deploy the mining operation.

Button text key: `STH_expedition.432.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_flag_year_1"* is set

### Effects

- **Randomly choose one of:**
  - **25:**
    - Medium Plus Fixed Alloys Reward: **yes**
  - **25:**
    - Massive Fixed Minerals Reward: **yes**
  - **25:**
    - Medium Fixed Pergium Reward: **yes**
  - **25:**
    - Small Fixed Boronite Reward: **yes**

## Option 2 of 3: Deploy the mining operation.

Button text key: `STH_expedition.432.b`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_flag_year_2"* is set

### Effects

- **Randomly choose one of:**
  - **25:**
    - Medium Plus Fixed Alloys Reward: **yes**
  - **25:**
    - Large Fixed Minerals Reward: **yes**
  - **25:**
    - Medium Fixed Dilithium Reward: **yes**
  - **25:**
    - Small Fixed Boronite Reward: **yes**

## Option 3 of 3: Deploy the mining operation.

Button text key: `STH_expedition.432.c`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_flag_year_3"* is set

### Effects

- **Randomly choose one of:**
  - **25:**
    - Massive Fixed Alloys Reward: **yes**
  - **25:**
    - Massive Plus Fixed Minerals Reward: **yes**
  - **25:**
    - Tiny Fixed Pergium Reward: **yes**
  - **25:**
    - Tiny Fixed Boronite Reward: **yes**

## Triggered By (2)

Events that fire this event:

- [`STH_expedition_4.410`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.410.md) - via its own effects (not a specific option)
- [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`) - via option 1 "Set a course.", option 2 "Let's investigate.", option 3 "We shall investigate."

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [Flagship 3-Year Mission: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.432.md) (`STH_expedition_4.432`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
