# sth_pulse.511

- **Type:** Event
- **ID:** `sth_pulse.511`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.511](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.511)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 1

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "Updated Country Name: \[THIS.GetName\]"*
- **Randomly choose one of:**
  - **10:**
    - **Rename:**
      - Key: \[This.Capital.GetName\] Alliance
      - Variable String: \[This.Capital.GetName\]
  - **10:**
    - **Rename:**
      - Key: Republic of \[This.Capital.GetName\]
      - Variable String: \[This.Capital.GetName\]
  - **10:**
    - **Rename:**
      - Key: Republic of Free \[This.Species.GetName\]
      - Variable String: \[This.Species.GetName\]
  - **10:**
    - **Rename:**
      - Key: \[This.Species.GetName\] Free Alliance
      - Variable String: \[This.Species.GetName\]
  - **10:**
    - **Rename:**
      - Key: \[This.Species.GetName\] Free People
      - Variable String: \[This.Species.GetName\]
  - **10:**
    - **Rename:**
      - Key: The Liberated Nation of \[This.Capital.GetName\]
      - Variable String: \[This.Capital.GetName\]
  - **10:**
    - **Modifier:**
      - `factor = 1000000`
      - **Any one of:**
        - Country type is **Neutral Zone**
        - Country type is **Demilitarized Zone**
        - Country type is **Primitive**
        - Country type is **Warp Capable**
        - Country type is **Agency**
        - Country type is **Science Ship**
        - Country type is **Shipyard**
        - Country type is **Naval Museum**
        - Country flag *"event_spawned"* is set
        - Country flag *"sth_event_country"* is set
        - Country flag *"alpha_beta_empire"* is set
        - Country flag *"gamma_empire"* is set
        - Country flag *"delta_empire"* is set
        - Country flag *"pirate_country"* is set
        - Country flag *"undine_vanguard"* is set
        - Country type is **Ufp Member World**
        - Country type is **Great House**
        - Country type is **Borg Event**
        - Country type is **Sth Undine Rebels**
        - Country flag *"kelpian_duchies"* is set
        - Country flag *"starfleet_science_country"* is set
        - Country flag *"dominion_war_country"* is set
        - Country flag *"cardassian_rebellion"* is set
        - Country flag *"romulan_tomed_country"* is set
        - Country flag *"naval_museum"* is set
        - Country flag *"coalition_of_hope"* is set
        - Country flag *"starfleet_naval_museum_country"* is set
        - Country type is **Extradimensional**
        - Country type is **Assimilation Cube**
        - Country type is **Unimatrix Zero**
        - Country flag *"maquisRebelsDMZ"* is set
        - Country flag *"antagonistColonyCountry"* is set
        - Country flag *"romulan_free_republic"* is set
        - Country flag *"unimatrix_zero"* is set
        - Country flag *"borg_cooperative"* is set
    - **Modifier:**
      - `factor = 0`
      - **None of these:**
        - Country type is **Neutral Zone**
        - Country type is **Demilitarized Zone**
        - Country type is **Primitive**
        - Country type is **Warp Capable**
        - Country type is **Agency**
        - Country type is **Science Ship**
        - Country type is **Shipyard**
        - Country type is **Naval Museum**
        - Country flag *"event_spawned"* is set
        - Country flag *"sth_event_country"* is set
        - Country flag *"alpha_beta_empire"* is set
        - Country flag *"gamma_empire"* is set
        - Country flag *"delta_empire"* is set
        - Country flag *"pirate_country"* is set
        - Country flag *"undine_vanguard"* is set
        - Country type is **Ufp Member World**
        - Country type is **Great House**
        - Country type is **Borg Event**
        - Country type is **Sth Undine Rebels**
        - Country flag *"kelpian_duchies"* is set
        - Country flag *"starfleet_science_country"* is set
        - Country flag *"dominion_war_country"* is set
        - Country flag *"cardassian_rebellion"* is set
        - Country flag *"romulan_tomed_country"* is set
        - Country flag *"naval_museum"* is set
        - Country flag *"coalition_of_hope"* is set
        - Country flag *"starfleet_naval_museum_country"* is set
        - Country type is **Extradimensional**
        - Country type is **Assimilation Cube**
        - Country type is **Unimatrix Zero**
        - Country flag *"maquisRebelsDMZ"* is set
        - Country flag *"antagonistColonyCountry"* is set
        - Country flag *"romulan_free_republic"* is set
        - Country flag *"unimatrix_zero"* is set
        - Country flag *"borg_cooperative"* is set
    - *Log: "no need for a new name"*

## Triggered By (1)

Events that fire this event:

- [`sth_pulse.510`](https://www.stnewhorizons.org/ai/events/sth_pulse.510.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_pulse.510`](https://www.stnewhorizons.org/ai/events/sth_pulse.510.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.510`](https://www.stnewhorizons.org/ai/events/sth_pulse.510.md)
- depth 1: [`sth_pulse.511`](https://www.stnewhorizons.org/ai/events/sth_pulse.511.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
