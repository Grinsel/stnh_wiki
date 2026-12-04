# enclave.311

- **Type:** Event
- **ID:** `enclave.311`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.311](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.311)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Unassign leader
- Transfer ownership to: Target "salvager enclave country"
- **If the following is true:**
  - Ship size is **Space Amoeba** OR Ship size is **Space Amoeba Mother**
- **Then do:**
  - **Randomly choose one of:**
    - **3:**
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **The source:**
          - Has active modifier **Amoeba Hunter**
      - **Target "salvager enclave country":**
        - Trigger event [enclave.312](https://www.stnewhorizons.org/ai/events/enclave.312.md) after 200 days
- **Queue Actions:**
  - Move To: Event Target:Salvager Enclave Starbase
  - **Wait:**
    - +5 Duration
  - **Effect:**
    - Id: Salvager Scrap Fleet Effect
    - *@from = true*
    - **The root scope:**
      - Destroy Fleet: This
- **The source:**
  - Trigger event [enclave.360](https://www.stnewhorizons.org/ai/events/enclave.360.md) after 120 days (random delay up to 40 days)

## Triggered By (1)

Events that fire this event:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`) - via option 2 "Scrap the \[scrappable_fleet_1.GetName\].", option 3 "Scrap the \[scrappable_fleet_2.GetName\].", option 4 "Scrap the \[scrappable_fleet_3.GetName\].", option 5 "Scrap the \[scrappable_fleet_4.GetName\]."

## Triggers (2)

Events this event fires:

- [`enclave.312`](https://www.stnewhorizons.org/ai/events/enclave.312.md) - from the event's own effects (not a specific option)
- [Reclaimed Bounty](https://www.stnewhorizons.org/ai/events/enclave.360.md) (`enclave.360`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`)
- depth 3: [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
