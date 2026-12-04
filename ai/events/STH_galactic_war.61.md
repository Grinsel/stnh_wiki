# STH_galactic_war.61

- **Type:** Event
- **ID:** `STH_galactic_war.61`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.61](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_galactic_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"location_planet_bajor"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned fleet:**
    - **Where:**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Great House Starbase**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
    - Set Location: Event Target:Location Planet Bajor
  - **Pick a random owned fleet:**
    - **Where:**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Great House Starbase**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
    - Set Location: Event Target:Location Planet Bajor
  - **Pick a random owned fleet:**
    - **Where:**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Great House Starbase**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
    - Set Location: Event Target:Location Planet Bajor
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
    - Country flag *"significant_power"* is set
    - **None of these:**
      - Country flag *"cardassian_union"* is set
      - Country flag *"klingon_empire"* is set
    - Is player-controlled
  - Trigger event [STH_galactic_war.63](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) after 3 days

## Triggered By (1)

Events that fire this event:

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.60.md) (`STH_galactic_war.60`) - via option 1 "Prepare the fleets for combat."

## Triggers (1)

Events this event fires:

- [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 23.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- depth 13: [Jem'Hadar Ambushed Defeated](https://www.stnewhorizons.org/ai/events/STH_dominion_story.244.md) (`STH_dominion_story.244`)
- depth 14: [Contact from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_dominion_story.224.md) (`STH_dominion_story.224`)
- depth 15: [Contact from The Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.225.md) (`STH_dominion_story.225`)
- depth 16: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) (`STH_cardassian_story.502`)
- depth 17: [\[From.GetName\] Interests](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.501.md) (`STH_cardassian_story.501`)
- depth 18: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.500.md) (`STH_cardassian_story.500`)
- depth 19: [`STH_cardassian_story.0`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md)
- depth 20: [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.52.md) (`STH_galactic_war.52`)
- depth 21: [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`)
- depth 22: [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.60.md) (`STH_galactic_war.60`)
- depth 23: [`STH_galactic_war.61`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.61.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
