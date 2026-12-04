# STH_tng_mu.12

- **Type:** Event
- **ID:** `STH_tng_mu.12`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.12](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.12)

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

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Tng Mu Era Contacts: **yes**
- **For every country:**
  - **If the following is true:**
    - Country flag *"terran_empire"* is set
  - **Then do:**
    - Create Te Starting Planets: **yes**
    - Set Terran Starting Fleet: **yes**
  - **Otherwise, if:**
    - Country flag *"romulan_republic"* is set
  - **Then do:**
    - Create Rom Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"coalition_of_hope"* is set
  - **Then do:**
    - Create Coh Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"klingon_empire"* is set
  - **Then do:**
    - Create Kdf Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"cardassian_union"* is set
  - **Then do:**
    - Create Mu Cardassian Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"vidiian_sodality"* is set
  - **Then do:**
    - Create Vid Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"the_dominion"* is set
  - **Then do:**
    - Create Dominion Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"the_borg_collective"* is set
  - **Then do:**
    - Create Borg Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"krenim_imperium"* is set
  - **Then do:**
    - Create Krenim Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"tholian_assembly"* is set
  - **Then do:**
    - Create Tholian Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"ferengi_alliance"* is set
  - **Then do:**
    - Create Ferengi Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"bajoran_republic"* is set
  - **Then do:**
    - Create Bajoran Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"talarian_republic"* is set
  - **Then do:**
    - Create Talar Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"kazon_sects"* is set
  - **Then do:**
    - Create Kazon Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"trabe_alliance"* is set
  - **Then do:**
    - Create Trabe Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"breen_confederacy"* is set
  - **Then do:**
    - Create Breen Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"malon_sanctity"* is set
  - **Then do:**
    - Create Malon Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"hirogen_hunters"* is set
  - **Then do:**
    - Create Hirogen Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"sona_command"* is set
  - **Then do:**
    - Create Sona Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"nyberrite_alliance"* is set
  - **Then do:**
    - Create Nyberon Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"pralor_auxiliary"* is set
  - **Then do:**
    - Create Pralor Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"cravic_imperative"* is set
  - **Then do:**
    - Create Cravic Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"tzenkethi_coalition"* is set
  - **Then do:**
    - Create Tzen Starting Planets: **yes**
  - **Otherwise, if:**
    - Country flag *"kzinti_empire"* is set
  - **Then do:**
    - Create Kzin Starting Planets: **yes**
  - **Create a new leader:**
    - Name:
    - Species: Owner Species
    - Class: Scientist
    - Skill:
  - *Log: "countries updated to MU TNG"*
  - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
  - **If the following is true:**
    - Is Significant Country: **yes**
  - **Then do:**
    - Apply modifier **"TNG Era Major Empire"** for -1 days
  - **If the following is true:**
    - Is Top Tier Country: **yes**
  - **Then do:**
    - Apply modifier **"TNG Era Major Empire"** for -1 days
  - **If the following is true:**
    - Is Medium Country: **yes**
  - **Then do:**
    - Apply modifier **"TNG Era Medium Empire"** for -1 days
  - **If the following is true:**
    - Is Minor Country: **yes**
  - **Then do:**
    - Apply modifier **"TNG Era Minor Empire"** for -1 days
  - Trigger event [STH_fix.138](https://www.stnewhorizons.org/ai/events/STH_fix.138.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - via option 5 "Create all Minors and Warp-Capables."

## Triggers (2)

Events this event fires:

- [`STH_fix.138`](https://www.stnewhorizons.org/ai/events/STH_fix.138.md) - from the event's own effects (not a specific option)
- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [`STH_fix.138`](https://www.stnewhorizons.org/ai/events/STH_fix.138.md)
- depth 3: [`STH_tng_mu.12`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.12.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
