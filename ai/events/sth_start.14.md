# sth_start.14

- **Type:** Event
- **ID:** `sth_start.14`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.14](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.14"*
- **If the following is true:**
  - Country type is **Fail text**
- **Then do:**
  - **Random Owned Species:**
    - **Where:**
      - Is Same Species Class: Root.Owner Main Species
    - Remember this as target *"realOwnerSpecies"*
  - **If the following is true:**
    - Target "realOwnerSpecies" exists
  - **Then do:**
    - *Log: "\[This.GetName\] - sth_start.14 dominant species fix"*
    - **Change Dominant Species:**
      - Species: Event Target:RealOwnerSpecies
      - Change All: **yes**
- **If the following is true:**
  - Has origin **The Great Journey**
  - Is Nomadic: **yes**
- **Then do:**
  - Ensure Voth Nomad Species Rights: **yes**
- **If the following is true:**
  - Country type is **Fail text**
  - **Not:** Country flag *"terran_empire"* is set
- **Then do:**
  - **If the following is true:**
    - Xenophile Country Traditions: OR Pacifist Country Traditions: OR Egalitarian Country Traditions:
  - **Then do:**
    - **Every Owned Pop Species:**
      - **Where:**
        - **Not:** Species class is **Gene-Engineered**
      - **Set Citizenship Type:**
        - Empire: Root
        - Type: Full Citizenship
        - Cooldown: **no**
      - **Set Living Standard:**
        - Empire: Root
        - Type: Decent Living Standards
        - Cooldown: **no**
  - **Otherwise:**
    - **Every Owned Pop Species:**
      - **Where:**
        - **Not:** Species class is **Gene-Engineered**
      - **Set Living Standard:**
        - Empire: Root
        - Type: Decent Living Standards
        - Cooldown: **no**
- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"orion_free_states"* is set
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
    - **Randomly choose one of:**
      - **75:**
        - Trigger event [enclave.2](https://www.stnewhorizons.org/ai/events/enclave.2.md) after 100 days
      - **25:**

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"husnock_ascendency"* is set
  - **Every Owned Pop Species:**
    - **Where:**
      - Is Species: B'Rinn OR Is Species: Neryj OR Is Species: Durnen
    - **Set Citizenship Type:**
      - Empire: Root
      - Type: Slaves
      - Cooldown: **no**
    - **Set Living Standard:**
      - Empire: Root
      - Type: Basic Subsistence
      - Cooldown: **no**
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Set Policy:**
    - Policy: Slavery
    - Option: Allowed
    - Cooldown: **yes**
  - Trigger event [STH_romulan_flavour.1100](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1100.md) after 3 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Set Policy:**
    - Policy: Artificial Intelligence Policy
    - Option: Servitude
    - Cooldown: **no**
- **Pick a random country:**
  - **Where:**
    - Country flag *"sona_command"* is set
  - **Set Policy:**
    - Policy: Slavery
    - Option: Allowed
    - Cooldown: **yes**
  - **Every Owned Pop Species:**
    - **Where:**
      - Is Species: Ellora OR Is Species: Tarlac
    - **Set Citizenship Type:**
      - Empire: Root
      - Type: Slaves
      - Cooldown: **no**
    - **Set Living Standard:**
      - Empire: Root
      - Type: Basic Subsistence
      - Cooldown: **no**
- **Pick a random country:**
  - **Where:**
    - Country flag *"trabe_alliance"* is set
  - **Set Policy:**
    - Policy: Slavery
    - Option: Allowed
    - Cooldown: **yes**
  - **Every Owned Pop Species:**
    - **Where:**
      - Species class is **Humanoid**
    - **Set Citizenship Type:**
      - Empire: Root
      - Type: Slaves
      - Cooldown: **no**
    - **Set Living Standard:**
      - Empire: Root
      - Type: Basic Subsistence
      - Cooldown: **no**
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - **Owner Species:**
    - Set Species Homeworld: Prev.Capital Scope
  - **Get Galaxy Setup Value:**
    - Setting: Costs Scale
    - Which: Assimilation Global Reward Mult
    - +1 Scale By
  - **The capital planet:**
    - **The star system:**
      - Set star flag *"borg_coordinates_set"*
      - Set variable *"unimatrix_code"* = 1
    - Set Borg Space Designations: **yes**

## Triggers (2)

Events this event fires:

- [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`) - from the event's own effects (not a specific option)
- [`STH_romulan_flavour.1100`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1100.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md) <- **this event**
- depth 1: [`STH_romulan_flavour.1100`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1100.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 3: [`enclave.22`](https://www.stnewhorizons.org/ai/events/enclave.22.md)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2030.md) (`enclave.2030`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.210.md) (`enclave.210`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.215.md) (`enclave.215`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.220.md) (`enclave.220`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.240.md) (`enclave.240`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.270.md) (`enclave.270`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.280.md) (`enclave.280`)
- depth 5: [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`)
- depth 5: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.211.md) (`enclave.211`)
- depth 5: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`)
- depth 5: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.245.md) (`enclave.245`)
- depth 5: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`)
- depth 5: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`)
- depth 5: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`)
- depth 5: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2040.md) (`enclave.2040`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.235.md) (`enclave.235`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`)
- depth 5: [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md)
- depth 5: [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.294.md) (`enclave.294`)
- depth 5: [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.295.md) (`enclave.295`)
- depth 5: [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.296.md) (`enclave.296`)
- depth 5: [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.297.md) (`enclave.297`)
- depth 5: [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.298.md) (`enclave.298`)
- depth 5: [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.299.md) (`enclave.299`)
- depth 6: [Commandeered Fleet Arrives.](https://www.stnewhorizons.org/ai/events/enclave.290.md) (`enclave.290`)
- depth 4: [`enclave.200`](https://www.stnewhorizons.org/ai/events/enclave.200.md)
- depth 4: [`enclave.204`](https://www.stnewhorizons.org/ai/events/enclave.204.md)
- depth 4: [Fleet Contract Ended](https://www.stnewhorizons.org/ai/events/enclave.2060.md) (`enclave.2060`)
- depth 5: [`enclave.2059`](https://www.stnewhorizons.org/ai/events/enclave.2059.md)

## Flags set by this event

`borg_coordinates_set`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
