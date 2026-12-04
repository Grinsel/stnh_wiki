# STH_expedition_situations.1

- **Type:** Event
- **ID:** `STH_expedition_situations.1`
- **Listed in:** [Events > STH_expedition_situations](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-situations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.1](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_situations` (faction: generic, category: misc, 6 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Country flag *"discovered_the_lembatta_cluster"* is set OR Country flag *"discovered_the_hromi_cluster"* is set
- **Not:** Country flag *"lembatta_expedition_project_offered"* is set
- **Not:** Country flag *"lembatta_expedition_situation_completed"* is set
- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Expedition to the Lembatta Cluster
- **None of these:**
  - Country flag *"lembatta_resolution_quarantine"* is set
  - Country flag *"lembatta_resolution_archive"* is set
  - Country flag *"lembatta_resolution_weaponize"* is set
  - Country flag *"lembatta_resolution_assimilate"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"discovered_the_lembatta_cluster"* is set
  - Has Lembatta Cluster Access: **yes**
- **Then do:**
  - Trigger event [STH_expedition_situations.2](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.2.md) after 90 days (random delay up to 30 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [Star Cluster Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.2.md) (`STH_expedition_situations.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_expedition_situations.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition_situations.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.1.md) <- **this event**
- depth 1: [Star Cluster Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.2.md) (`STH_expedition_situations.2`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
