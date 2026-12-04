# STH_tng_mu.13

- **Type:** Event
- **ID:** `STH_tng_mu.13`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.13](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "TNG Start - Create Fleets"*
- **For every country:**
  - **Where:**
    - Is a normal country OR Country type is **Ufp Member World** OR Country flag *"undine_vanguard"* is set OR Country flag *"the_borg_collective"* is set
  - **For every owned fleet:**
    - **Where:**
      - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Unassign leader
    - Delete Fleet: This
  - Remember this as target *"temp_owner"*
  - +0.00005 Create Fleet From Naval Cap
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: Target "temp owner"
      - Set Location: Event Target:Temp Owner.Capital Scope.Star
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
        - Graphical Culture: Event Target:Temp Owner
        - Prefix: **yes**
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: Target "temp owner"
      - Set Location: Event Target:Temp Owner.Capital Scope.Star
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Science Ship
        - Graphical Culture: Event Target:Temp Owner
        - Prefix: **yes**
      - **The owner:**
        - **Create a new leader:**
          - Name:
          - Species: Owner Species
          - Class: Scientist
          - Skill:
      - Assign leader: last_created_leader
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_cardassian_alliance"* is set
  - **Give Technology:**
    - Tech: Heavy Raider Blueprints
    - Message: **no**
  - **Give Technology:**
    - Tech: Battleship Blueprints
    - Message: **no**
  - +0.000005 Create Fleet From Naval Cap
- **Pick a random country:**
  - **Where:**
    - Country flag *"coalition_of_hope_tng"* is set
  - +0.000002 Create Fleet From Naval Cap

## Triggered By (1)

Events that fire this event:

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - via option 5 "Create all Minors and Warp-Capables."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.13`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.13.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
