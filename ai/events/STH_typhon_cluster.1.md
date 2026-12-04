# STH_typhon_cluster.1

- **Type:** Event
- **ID:** `STH_typhon_cluster.1`
- **Listed in:** [Events > STH_typhon_cluster](https://www.stnewhorizons.org/ai/events/groups/sth-typhon-cluster.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_typhon_cluster&selectedEvent=STH_typhon_cluster.1](https://www.stnewhorizons.org/events.html?namespace=STH_typhon_cluster&selectedEvent=STH_typhon_cluster.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_typhon_cluster` (faction: generic, category: misc, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_typhon_expanse_cluster_events.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Is player-controlled
  - Country flag *"romulan_star_empire"* is set OR Country flag *"tholian_assembly"* is set
  - **Not:** Country flag *"typhon_expanse_survey_offered"* is set
  - **Not:** Country flag *"typhon_expanse_survey_complete"* is set
- **The source:**
  - **Any System Planet:**
    - Has Carrier Flag: Typhon Expanse Cluster Gateway

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"typhon_expanse_survey_offered"*
  - Trigger event [STH_typhon_cluster.2](https://www.stnewhorizons.org/ai/events/STH_typhon_cluster.2.md) after 1 days
- **The source:**
  - **Random System Planet:**
    - **Where:**
      - Has Carrier Flag: Typhon Expanse Cluster Gateway
    - **Enable special project:**
      - Name: Prepare a Typhon Expanse Survey
      - Location: This
      - Owner: Root.Owner

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_system_survey_ship`

## Triggers (1)

Events this event fires:

- [Opportunity: The Typhon Expanse](https://www.stnewhorizons.org/ai/events/STH_typhon_cluster.2.md) (`STH_typhon_cluster.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_typhon_cluster.1`](https://www.stnewhorizons.org/ai/events/STH_typhon_cluster.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_typhon_cluster.1`](https://www.stnewhorizons.org/ai/events/STH_typhon_cluster.1.md) <- **this event**
- depth 1: [Opportunity: The Typhon Expanse](https://www.stnewhorizons.org/ai/events/STH_typhon_cluster.2.md) (`STH_typhon_cluster.2`)

## Flags set by this event

`typhon_expanse_survey_offered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
