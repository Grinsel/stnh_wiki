# STH_tng_mu.15

- **Type:** Event
- **ID:** `STH_tng_mu.15`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.15](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Has Tng Era Mirror Scenario: **yes**
- Country flag *"klingon_cardassian_alliance"* is set OR Country flag *"mirror_klingon_cardassian_alliance"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"klingon_cardassian_alliance"*
- Remember this globally as target *"mirror_klingon_cardassian_alliance"*
- Remember this globally as target *"klingon_empire"*
- Remember this globally as target *"mirror_klingon_empire"*
- Remember this globally as target *"cardassian_union"*
- Remember this globally as target *"mirror_cardassian_union"*
- Ensure Klingon Cardassian Species Exist: **yes**
- Ensure Klingon Cardassian Alliance Species Rights: **yes**
- Create Mu Klingon Starting Planets: **yes**
- Create Mu Cardassian Starting Planets: **yes**
- **Every Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **If the following is true:**
    - Is a colony
  - **Then do:**
    - Transfer ownership to: The root scope
  - **Otherwise:**
    - **Create Colony:**
      - Owner: Root
      - Species: Event Target:BajoranSpecies
  - Remove modifier **"Bajoran Resistance Cells"**
  - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
  - Remove modifier **"Occupation"**
  - Remove planet flag *"bajoran_resistance"*
  - Remove planet flag *"tng_bajor_occupation_start"*
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: The root scope
    - **Otherwise:**
      - **Create Starbase:**
        - Size: Outpost
        - Owner: Root
    - **Every System Planet:**
      - **Set Surveyed:**
        - Surveyed: **yes**
        - Surveyor: Root
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Qunos
  - Set Capital: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_tng_mu.14`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.14.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Klingon-Cardassian Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.2.md) (`STH_tng_mu.2`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon-Cardassian Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.2.md) (`STH_tng_mu.2`)
- depth 1: [`STH_tng_mu.14`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.14.md)
- depth 2: [`STH_tng_mu.15`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.15.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
