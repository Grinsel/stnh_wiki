# STH_MirrorUniverse_event.999

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.999`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.999](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_MirrorUniverse_events.txt`

## Trigger Conditions

The event can only fire if:

- Sth Mirror Maps: **yes**
- Has Tng Era Mirror Scenario: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **If the following is true:**
    - Country flag *"united_earth"* is set
  - **Then do:**
    - Become Terran Empire: **yes**
  - **Otherwise, if:**
    - Country flag *"romulan_star_empire"* is set
  - **Then do:**
    - Become Romulan Republic: **yes**
  - **Otherwise, if:**
    - Country flag *"ferengi_alliance"* is set
  - **Then do:**
    - Become Ferengi Cooperative: **yes**
  - **Otherwise, if:**
    - Country flag *"vulcan_high_command"* is set
  - **Then do:**
    - Become Vulcan Rebellion: **yes**
  - **Otherwise, if:**
    - Country flag *"andorian_empire"* is set
  - **Then do:**
    - Become Andorian Rebellion: **yes**
  - **Otherwise, if:**
    - Country flag *"tellarian_technocracy"* is set
  - **Then do:**
    - Become Tellarite Rebellion: **yes**
  - **Otherwise, if:**
    - Country flag *"klingon_empire"* is set
  - **Then do:**
    - Become Mirror Klingons: **yes**
  - **Otherwise, if:**
    - Country flag *"trill_republic"* is set
  - **Then do:**
    - Become Mirror Trills: **yes**
  - **Otherwise, if:**
    - Country flag *"cardassian_union"* is set
  - **Then do:**
    - Become Mirror Cardassians: **yes**
  - **Otherwise, if:**
    - Country flag *"benzarian_commonwealth"* is set
  - **Then do:**
    - Become Mirror Benzites: **yes**
  - **Otherwise, if:**
    - Country flag *"bolian_league"* is set
  - **Then do:**
    - Become Mirror Bolians: **yes**
  - **Otherwise, if:**
    - Country flag *"bajoran_republic"* is set
  - **Then do:**
    - Become Mirror Bajorans: **yes**
  - **Otherwise, if:**
    - Country flag *"the_dominion"* is set
  - **Then do:**
    - Become Mirror Dominion: **yes**
  - **Otherwise, if:**
    - Country flag *"the_borg_collective"* is set
  - **Then do:**
    - Become Mirror Borg: **yes**
  - **Otherwise, if:**
    - Country flag *"tholian_assembly"* is set
  - **Then do:**
    - Become Mirror Tholians: **yes**
  - **Otherwise, if:**
    - Is a normal country
    - **None of these:**
      - Country flag *"mirror_universe_ethics"* is set
      - Country flag *"united_earth"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"ferengi_alliance"* is set
      - Country flag *"vulcan_high_command"* is set
      - Country flag *"andorian_empire"* is set
      - Country flag *"tellarian_technocracy"* is set
      - Country flag *"trill_republic"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"benzarian_commonwealth"* is set
      - Country flag *"bolian_league"* is set
      - Country flag *"bajoran_republic"* is set
      - Country flag *"the_dominion"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"tholian_assembly"* is set
      - Country flag *"terran_empire"* is set
  - **Then do:**
    - Become Mirror Other: **yes**
  - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
  - **If the following is true:**
    - Country flag *"the_borg_collective"* is set
  - **Then do:**
    - Trigger event [STH_borg.2002](https://www.stnewhorizons.org/ai/events/STH_borg.2002.md) after 10 days

## Triggered By (1)

Events that fire this event:

- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`) - via option 5 "Add the Alpha Quadrant Powers.", option 6 "Add the Beta Quadrant Powers.", option 7 "Add the Gamma Quadrant Powers.", option 8 "Add the Delta Quadrant Powers."

## Triggers (2)

Events this event fires:

- [`STH_borg.2002`](https://www.stnewhorizons.org/ai/events/STH_borg.2002.md) - from the event's own effects (not a specific option)
- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- depth 3: [`STH_MirrorUniverse_event.999`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
