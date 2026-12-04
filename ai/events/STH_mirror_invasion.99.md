# STH_mirror_invasion.99

- **Type:** Event
- **ID:** `STH_mirror_invasion.99`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.99](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.99)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_mirror_invasion_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"mirror_universe_crisis_resolved_won"*
- Remove Point Of Interest: Mirror Universe Fed Spawn 1
- Remove Point Of Interest: Mirror Universe Fed Spawn 2a
- Remove Point Of Interest: Mirror Universe Fed Spawn 2b
- **For every country:**
  - Remove country flag *"mirror_universe_target"*
  - Remove country flag *"mirror_universe_crisis_first_portal_seen"*
  - Remove country flag *"mirror_universe_crisis_escapee_met"*
  - Remove country flag *"mirror_universe_crisis_full_invasion"*
  - Remove country flag *"mirror_universe_appeased_vanguard"*
  - Remove country flag *"terran_empire_vanguard_destroyed"*
  - Remove country flag *"terran_empire_vanguard_leader_met"*
  - Remove country flag *"terran_empire_war_invite"*
  - Remove country flag *"terran_empire_vanguard_leader_met_2"*
  - Remove country flag *"mirror_universe_crisis_fed_second_a_portal_seen"*
  - Remove country flag *"mirror_universe_crisis_fed_second_b_portal_seen"*
  - Remove country flag *"terran_empire_vanguard_2_destroyed"*
- **For every owned planet:**
  - **The star system:**
    - Remove star flag *"mirror_universe_portal_system_1"*

## Triggered By (1)

Events that fire this event:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.90.md) (`STH_mirror_invasion.90`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.90.md) (`STH_mirror_invasion.90`)
- depth 5: [`STH_mirror_invasion.99`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.99.md) <- **this event**

## Flags set by this event

`mirror_universe_crisis_resolved_won`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
