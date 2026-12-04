# STH_hero_leader.1

- **Type:** Event
- **ID:** `STH_hero_leader.1`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.1](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_leader_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set OR Country flag *"united_human_remnant"* is set OR Country flag *"interstellar_union"* is set
  - Trigger event [STH_hero_leader.10](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_hero_leader2.10](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.10.md) after 200 days (random delay up to 190 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_hero_leader3.10](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.10.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_hero_leader3.11](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.11.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_hero_leader2.11](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.11.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
  - Trigger event [STH_hero_leader2.13](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.13.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"vidiian_sodality"* is set
    - Years passed: more than 198
  - Trigger event [STH_hero_leader1.10](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.10.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"orion_free_states"* is set
  - Trigger event [STH_hero_leader1.20](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.20.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Trigger event [STH_hero_leader1.11](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.11.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"krenim_imperium"* is set
  - Trigger event [STH_hero_leader1.12](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.12.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Trigger event [STH_hero_leader1.21](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.21.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Trigger event [STH_hero_leader1.16](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.16.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"bolian_league"* is set
  - Trigger event [STH_hero_leader1.22](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.22.md) after 190 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"denobulan_unity"* is set
  - Trigger event [STH_hero_leader1.14](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.14.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"betazoid_houses"* is set
    - Is Member World: **no**
  - Trigger event [STH_hero_leader1.15](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.15.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"caitian_union"* is set
    - Is Member World: **no**
  - Trigger event [STH_hero_leader1.25](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.25.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"breen_confederacy"* is set
    - Is Member World: **no**
  - Trigger event [STH_hero_leader1.17](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.17.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"hirogen_hunters"* is set
    - Is Member World: **no**
  - Trigger event [STH_hero_leader1.18](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.18.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"qomar_planetary_alliance"* is set
    - Is Member World: **no**
  - Trigger event [STH_hero_leader1.19](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.19.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"benzarian_commonwealth"* is set
    - Is Member World: **no**
  - Trigger event [STH_hero_leader1.23](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.23.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"zakdorn_alliance"* is set
    - Is Member World: **no**
  - Trigger event [STH_hero_leader1.24](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.24.md) after 180 days (random delay up to 170 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"trill_republic"* is set
    - Is Member World: **no**
  - Trigger event [STH_hero_leader2.14](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.14.md) after 180 days (random delay up to 170 days)
- **For every country:**
  - **Where:**
    - **Any one of:**
      - Country flag *"tamarian_unity"* is set
      - Country flag *"haakonian_order"* is set
      - Country flag *"edosian_commission"* is set
      - Country flag *"tholian_assembly"* is set
      - Country flag *"cheronite_nation"* is set
      - Country flag *"devorian_solidarity"* is set
      - Country flag *"acamarian_sovereignty"* is set
      - Country flag *"suliban_cabal"* is set
      - Country flag *"voth_theocracy"* is set
      - Country flag *"skrreean_republic"* is set
      - Country flag *"dosi_confederacy"* is set
      - Country flag *"wadi_emirates"* is set
      - Country flag *"karemman_foundation"* is set
      - Country flag *"talaxian_empire"* is set
      - Country flag *"united_congress_of_banea"* is set
      - Country flag *"lurian_principality"* is set
      - Country flag *"kazon_sects"* is set
  - Trigger event [STH_hero_leader1.13](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.13.md) after 360 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (23)

Events this event fires:

- [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.10.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.11.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.12`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.12.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.13`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.13.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.14.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.15`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.15.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.16`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.16.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.17`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.17.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.18`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.18.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.19`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.19.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.20`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.20.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.21`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.21.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.22`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.22.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.23`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.23.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.24`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.24.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader1.25`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.25.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader2.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.10.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader2.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.11.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader2.13`](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.13.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader2.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.14.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader3.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.10.md) - from the event's own effects (not a specific option)
- [`STH_hero_leader3.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.11.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) <- **this event**
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 1: [`STH_hero_leader1.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.10.md)
- depth 1: [`STH_hero_leader1.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.11.md)
- depth 1: [`STH_hero_leader1.12`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.12.md)
- depth 1: [`STH_hero_leader1.13`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.13.md)
- depth 1: [`STH_hero_leader1.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.14.md)
- depth 1: [`STH_hero_leader1.15`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.15.md)
- depth 1: [`STH_hero_leader1.16`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.16.md)
- depth 1: [`STH_hero_leader1.17`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.17.md)
- depth 1: [`STH_hero_leader1.18`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.18.md)
- depth 1: [`STH_hero_leader1.19`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.19.md)
- depth 1: [`STH_hero_leader1.20`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.20.md)
- depth 1: [`STH_hero_leader1.21`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.21.md)
- depth 1: [`STH_hero_leader1.22`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.22.md)
- depth 1: [`STH_hero_leader1.23`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.23.md)
- depth 1: [`STH_hero_leader1.24`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.24.md)
- depth 1: [`STH_hero_leader1.25`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.25.md)
- depth 1: [`STH_hero_leader2.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.10.md)
- depth 1: [`STH_hero_leader2.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.11.md)
- depth 1: [`STH_hero_leader2.13`](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.13.md)
- depth 1: [`STH_hero_leader2.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.14.md)
- depth 1: [`STH_hero_leader3.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.10.md)
- depth 1: [`STH_hero_leader3.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.11.md)
- depth 2: [Mysterious Signal Detected](https://www.stnewhorizons.org/ai/events/STH_cause_effect.102.md) (`STH_cause_effect.102`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.20.md) (`STH_hero_leader.20`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.21.md) (`STH_hero_leader.21`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.22.md) (`STH_hero_leader.22`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.23.md) (`STH_hero_leader.23`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.25.md) (`STH_hero_leader.25`)
- depth 2: [A new role for a decorated Military Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.43.md) (`STH_hero_leader.43`)
- depth 2: [Robert April](https://www.stnewhorizons.org/ai/events/STH_hero_leader.47.md) (`STH_hero_leader.47`)
- depth 2: [Android Research](https://www.stnewhorizons.org/ai/events/STH_hero_mission.30.md) (`STH_hero_mission.30`)
- depth 2: [`STH_occupation_situation.100`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.100.md)
- depth 3: [`STH_hero_leader_tng.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.10.md)
- depth 4: [`STH_hero_leader_tng.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.1.md)
- depth 4: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.23.md) (`STH_hero_leader_tng.23`)
- depth 4: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.25.md) (`STH_hero_leader_tng.25`)
- depth 5: [`STH_hero_leader_tng.40`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.40.md)
- depth 5: [`STH_hero_leader_tng.45`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.45.md)
- depth 3: [`STH_hero_leader_tng.50`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.50.md)
- depth 5: [`STH_hero_leader_tng.55`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.55.md)
- depth 5: [`STH_hero_leader_tng.60`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.60.md)
- depth 5: [`STH_hero_leader_tng.65`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.65.md)
- depth 6: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_tng.55.md) (`STH_tng.55`)
- depth 3: [`STH_hero_leader_tng_mu.50`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.50.md)
- depth 5: [`STH_hero_leader_tng_mu.40`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.40.md)
- depth 4: [`STH_hero_leader_tng_mu.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.1.md)
- depth 5: [`STH_hero_leader_tng_mu.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.10.md)
- depth 5: [`STH_hero_leader_tng_mu.45`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.45.md)
- depth 5: [`STH_hero_leader_tng_mu.55`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.55.md)
- depth 5: [`STH_hero_leader_tng_mu.60`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.60.md)
- depth 5: [`STH_hero_leader_tng_mu.65`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.65.md)
- depth 6: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.23.md) (`STH_hero_leader_tng_mu.23`)
- depth 6: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.25.md) (`STH_hero_leader_tng_mu.25`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
