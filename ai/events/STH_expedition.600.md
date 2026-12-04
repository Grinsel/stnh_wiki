# Flagship 3-Year Mission Year 3: Home

- **Type:** Event
- **ID:** `STH_expedition.600`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.600](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Flagship 3-Year Mission Year 3: Home (text key `STH_expedition.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerHome` ([image](https://www.stnewhorizons.org/pictures/caretakerHome.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

Our flagship has returned home to \[Root.GetHomeWorldName\] and the experiences gained by \[sth_expedition_Leader_flag.GetName\] and their crew will be invaluable. Once the crew has rested and recovered they are free to start their next adventure.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_flagship"* is set
  - **The fleet:**
    - Remove fleet flag *"sth_expedition_flagship"*
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - Set Leader: Event Target:Sth Expedition Leader Flag
    - **The leader:**
      - Lose trait: **On an Expedition**

## Options (1)

1. Welcome home.

## Option 1 of 1: Welcome home.

Button text key: `STH_expedition.600.a`

### Effects

- Remove country flag *"sth_expedition_flag_ongoing"*
- Remove country flag *"STH_expedition_flag_year_3"*
- Clear Global Event Target: Sth Expedition Leader Flag

## Triggered By (3)

Events that fire this event:

- [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`) - via option 1 "Energy for Omega Molecule.", option 2 "Energy for Pergium.", option 3 "Minerals for Dilithium.", option 4 "Nothing."
- [Flagship 3-Year Mission Year 3: Mission from home](https://www.stnewhorizons.org/ai/events/STH_expedition.487.md) (`STH_expedition.487`) - via option 1 "Proceed."
- [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`) - via option 1 "Excellent."

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
