# STH_andromeda.1280

- **Type:** Event
- **ID:** `STH_andromeda.1280`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1280](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1280)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country type is **Extradimensional**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - *Log: "anchor built and STH_andromeda.1280 executed, not yet reaching fleet owner switch"*
  - **Pick a random country:**
    - **Where:**
      - Country type is **Portal Holder**
    - Remember this as target *"portal_holder_1"*
  - **Random Controlled Ship:**
    - **Where:**
      - Ship size is **%N/C%**
    - **The fleet:**
      - Set Event Locked: **yes**
      - Transfer ownership to: Target "portal holder 1"
      - *Log: "anchor built and STH_andromeda.1280 executed, reaching fleet owner switch"*
- **If the following is true:**
  - **The owner:**
    - Country type is **Extradimensional**
- **Then do:**
  - **For every country:**
    - **Where:**
      - Event chain *"andromeda_invasion_chain"* is active
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain
      - Counter: Dimensional Anchors Active
      - `amount = 1`
- **Otherwise, if:**
  - **The owner:**
    - Country type is **Extradimensional 2**
- **Then do:**
  - **For every country:**
    - **Where:**
      - Event chain *"andromeda_invasion_chain_2"* is active
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain 2
      - Counter: Dimensional Anchors Active
      - `amount = 1`
- **Otherwise, if:**
  - **The owner:**
    - Country type is **Extradimensional 3**
- **Then do:**
  - **For every country:**
    - **Where:**
      - Event chain *"andromeda_invasion_chain_3"* is active
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain 3
      - Counter: Dimensional Anchors Active
      - `amount = 1`

## Triggered By (4)

Events that fire this event:

- [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`) - via its own effects (not a specific option)
- [`STH_andromeda.1100`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1100.md) - via its own effects (not a specific option)
- [`STH_andromeda.1200`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1200.md) - via its own effects (not a specific option)
- [`STH_andromeda.1301`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `andromeda_invasion_chain`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_1` (goal ), `andromeda_kills_us_1` (goal ), `andromeda_kills_others_1` (goal ), `andromeda_victims_1` (goal ), `andromeda_planets_1` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (7):** [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1007.md) (`STH_andromeda.1007`), [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1009.md) (`STH_andromeda.1009`), [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1282`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1282.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

### `andromeda_invasion_chain_2`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_2` (goal ), `andromeda_kills_us_2` (goal ), `andromeda_kills_others_2` (goal ), `andromeda_victims_2` (goal ), `andromeda_planets_2` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [A second portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1110.md) (`STH_andromeda.1110`), [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1282`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1282.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

### `andromeda_invasion_chain_3`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_3` (goal ), `andromeda_kills_us_3` (goal ), `andromeda_kills_others_3` (goal ), `andromeda_victims_3` (goal ), `andromeda_planets_3` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [Third Portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1210.md) (`STH_andromeda.1210`), [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1282`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1282.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
