# Ship Destroyed, escape pods found!

- **Type:** Event
- **ID:** `STH_expedition_4.1002`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.1002](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Ship Destroyed, escape pods found! (text key `STH_expedition_1.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am receiving reports that following a battle we have picked up reports of \[Root.GetName\] escape pods and debris coming from the last known location of our expeditionary fleet. We have dispatched a team to retrieve the survivors and bring them home.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_hero_ship"* is set
  - Remember this as target *"sth_expedition_hero_ship"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_hero_fleet"* is set
  - Remember this as target *"sth_expedition_hero_fleet"*

## Options (1)

1. Bring the Ship Home.

## Option 1 of 1: Bring the Ship Home.

Button text key: `STH_expedition_2.1002.a`

### Effects

- Large Fixed Influence Cost: **yes**
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_hero_ship"* is set
  - **The fleet:**
    - **The leader:**
      - Unassign leader
  - Destroy Ship: THIS
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_hero_fleet"* is set
  - Remove fleet flag *"sth_expedition_hero_fleet"*
  - **The leader:**
    - Unassign leader
  - Set Event Locked: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remove leader flag *"sth_expedition_leader_3"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Flagship Expedition: To Boldly Go
  - Abort Situation: This

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`) - via option 1 "Engage the pirates."

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.1002.md) (`STH_expedition_4.1002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
