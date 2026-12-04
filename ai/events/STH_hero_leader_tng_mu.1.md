# STH_hero_leader_tng_mu.1

- **Type:** Event
- **ID:** `STH_hero_leader_tng_mu.1`
- **Listed in:** [Events > STH_hero_leader_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.1](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader_tng_mu` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_mu_scenario_hero_leader_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Has Tng Era Mirror Scenario: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"terran_empire"* is set
  - Trigger event [STH_hero_leader_tng_mu.10](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.10.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set OR Country flag *"klingon_cardassian_alliance"* is set
  - Trigger event [STH_hero_leader_tng_mu.40](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.40.md) after 200 days (random delay up to 190 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set OR Country flag *"romulan_republic"* is set
  - Trigger event [STH_hero_leader_tng_mu.45](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.45.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set OR Country flag *"klingon_cardassian_alliance"* is set
  - Trigger event [STH_hero_leader_tng_mu.50](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.50.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
  - Trigger event [STH_hero_leader_tng_mu.55](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.55.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"orion_free_states"* is set
  - Trigger event [STH_hero_leader_tng_mu.60](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.60.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set OR Country flag *"klingon_cardassian_alliance"* is set
  - Trigger event [STH_hero_leader_tng_mu.65](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.65.md) after 190 days (random delay up to 180 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (7)

Events this event fires:

- [`STH_hero_leader_tng_mu.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.10.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader_tng_mu.40`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.40.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader_tng_mu.45`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.45.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader_tng_mu.50`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.50.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader_tng_mu.55`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.55.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader_tng_mu.60`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.60.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader_tng_mu.65`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.65.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader3.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.11.md)
- depth 2: [`STH_occupation_situation.100`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.100.md)
- depth 3: [`STH_hero_leader_tng_mu.50`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.50.md)
- depth 4: [`STH_hero_leader_tng_mu.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.1.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
