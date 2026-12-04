# The Quarantine Horizon

- **Type:** Event
- **ID:** `STH_lembatta.50`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.50](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.50)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Quarantine Horizon (text key `STH_lembatta.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Veil Relay has surrendered a new coordinate cluster, one centered on the toxic world of Havenfall. The telemetry suggests that the world served as a quarantine anchor and emergency command post for the network. If the earlier expedition uncovered the truth of Lembatta, it was almost certainly here.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"lembatta_site_veil_relay_complete"* is set

## Description variant 2 of 2

Our ships have opened a corridor deeper toward the toxic worlds at the center of the cluster, but without a full breach of the Veil Relay we still lack the exact routing data needed to attempt the approach.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Country flag *"lembatta_site_veil_relay_complete"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_stage_8_reached"*
  - **If the following is true:**
    - Country flag *"lembatta_site_veil_relay_complete"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.140](https://www.stnewhorizons.org/ai/events/STH_lembatta.140.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggers (1)

Events this event fires:

- [`STH_lembatta.140`](https://www.stnewhorizons.org/ai/events/STH_lembatta.140.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`)
- depth 2: [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`)
- depth 3: [Opportunity: Stabilize the Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.162.md) (`STH_lembatta.162`)
- depth 4: [The Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.104.md) (`STH_lembatta.104`)
- depth 5: [`STH_lembatta.140`](https://www.stnewhorizons.org/ai/events/STH_lembatta.140.md)
- depth 6: [The Quarantine Horizon](https://www.stnewhorizons.org/ai/events/STH_lembatta.50.md) (`STH_lembatta.50`) <- **this event**

## Flags set by this event

`lembatta_stage_8_reached`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
