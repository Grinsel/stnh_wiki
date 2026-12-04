# STH_andromeda.1282

- **Type:** Event
- **ID:** `STH_andromeda.1282`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1282](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1282)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"andromeda_invasion_started"* is set
- Country type is **Extradimensional**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country type is **Extradimensional**
  - **FROM:**
    - Event chain *"andromeda_invasion_chain"* is active
- **Then do:**
  - **FROM:**
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain
      - Counter: Andromedan Wave 1 kills by us
      - `amount = 1`
- **Otherwise, if:**
  - Country type is **Extradimensional 2**
  - **FROM:**
    - Event chain *"andromeda_invasion_chain_2"* is active
- **Then do:**
  - **FROM:**
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain 2
      - Counter: Andromedan Wave 2 kills by us
      - `amount = 1`
- **Otherwise, if:**
  - Country type is **Extradimensional 3**
  - **FROM:**
    - Event chain *"andromeda_invasion_chain_3"* is active
- **Then do:**
  - **FROM:**
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain 3
      - Counter: Andromedan Wave 3 kills by us
      - `amount = 1`
- **If the following is true:**
  - Country type is **Extradimensional**
- **Then do:**
  - **For every country:**
    - **Where:**
      - Event chain *"andromeda_invasion_chain"* is active
      - **Not:** Is the same as FROM
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain
      - Counter: Andromedan Wave 1 kills by others
      - `amount = 1`
- **Otherwise, if:**
  - Country type is **Extradimensional 2**
- **Then do:**
  - **For every country:**
    - **Where:**
      - Event chain *"andromeda_invasion_chain_2"* is active
      - **Not:** Is the same as FROM
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain 2
      - Counter: Andromedan Wave 2 kills by others
      - `amount = 1`
- **Otherwise, if:**
  - Country type is **Extradimensional 3**
- **Then do:**
  - **For every country:**
    - **Where:**
      - Event chain *"andromeda_invasion_chain_3"* is active
      - **Not:** Is the same as FROM
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain 3
      - Counter: Andromedan Wave 3 kills by others
      - `amount = 1`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `andromeda_invasion_chain`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_1` (goal ), `andromeda_kills_us_1` (goal ), `andromeda_kills_others_1` (goal ), `andromeda_victims_1` (goal ), `andromeda_planets_1` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (7):** [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1007.md) (`STH_andromeda.1007`), [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1009.md) (`STH_andromeda.1009`), [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`), [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

### `andromeda_invasion_chain_2`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_2` (goal ), `andromeda_kills_us_2` (goal ), `andromeda_kills_others_2` (goal ), `andromeda_victims_2` (goal ), `andromeda_planets_2` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [A second portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1110.md) (`STH_andromeda.1110`), [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`), [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

### `andromeda_invasion_chain_3`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_3` (goal ), `andromeda_kills_us_3` (goal ), `andromeda_kills_others_3` (goal ), `andromeda_victims_3` (goal ), `andromeda_planets_3` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [Third Portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1210.md) (`STH_andromeda.1210`), [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`), [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
