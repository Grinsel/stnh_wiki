# STH_nemesis.34

- **Type:** Event
- **ID:** `STH_nemesis.34`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.34](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_nemesis_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country flag *"sth_nemesis_target_country"* is set
  - Remove country flag *"sth_nemesis_target_country"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"talaura"* is set
  - Remember this as target *"talaura"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Assign leader: Target "talaura"
- **If the following is true:**
  - **For any neighboring country where:**
    - Is player-controlled
    - Country flag *"united_federation_of_planets"* is set
    - **None of these:**
      - Is at war with The root scope
      - Is an Assimilator empire
- **Then do:**
  - **Random Neighbor Country:**
    - **Where:**
      - Is player-controlled
      - Country flag *"united_federation_of_planets"* is set
      - **None of these:**
        - Is at war with The root scope
        - Is an Assimilator empire
    - Set country flag *"sth_nemesis_target_country"*
    - Remember this globally as target *"sth_nemesis_target_country"*
    - Trigger event [STH_nemesis.35](https://www.stnewhorizons.org/ai/events/STH_nemesis.35.md) after 1 days
- **Otherwise, if:**
  - **For any neighboring country where:**
    - Is player-controlled
    - Country flag *"klingon_empire"* is set OR Country flag *"cardassian_union"* is set OR Country flag *"breen_confederacy"* is set OR Country flag *"ferengi_alliance"* is set
    - **None of these:**
      - Is at war with The root scope
      - Is an Assimilator empire
      - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - **Random Neighbor Country:**
    - **Where:**
      - Is player-controlled
      - Country flag *"klingon_empire"* is set OR Country flag *"cardassian_union"* is set OR Country flag *"breen_confederacy"* is set OR Country flag *"ferengi_alliance"* is set
      - **None of these:**
        - Is at war with The root scope
        - Is an Assimilator empire
        - Country flag *"romulan_star_empire"* is set
    - Set country flag *"sth_nemesis_target_country"*
    - Remember this globally as target *"sth_nemesis_target_country"*
    - Trigger event [STH_nemesis.35](https://www.stnewhorizons.org/ai/events/STH_nemesis.35.md) after 1 days
- **Otherwise:**
  - Trigger event [STH_nemesis.100](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [`STH_nemesis.33`](https://www.stnewhorizons.org/ai/events/STH_nemesis.33.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Urgent Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.35.md) (`STH_nemesis.35`) - from the event's own effects (not a specific option)
- [Reman's battle for indepance](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) (`STH_nemesis.100`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [Time to end the Reman threat](https://www.stnewhorizons.org/ai/events/STH_nemesis.21.md) (`STH_nemesis.21`)
- depth 6: [`STH_nemesis.22`](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md)
- depth 7: [Reman's battle for indepance](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) (`STH_nemesis.100`)
- depth 8: [`STH_nemesis.34`](https://www.stnewhorizons.org/ai/events/STH_nemesis.34.md) <- **this event**

## Flags set by this event

`sth_nemesis_target_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
