# The Heart of the Veil

- **Type:** Event
- **ID:** `STH_lembatta.60`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.60](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.60)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Heart of the Veil (text key `STH_lembatta.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Havenfall has given us what we need: a command cipher and a final vector into the hidden core of the Ashen Veil. The Citadel Node now stands open to investigation. Whatever judgment the Acheron mission once tried to make, it now falls to us.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"lembatta_site_quarantine_world_complete"* is set

## Description variant 2 of 2

The inner mask is thinning, but the Ashen Veil still withholds its core command pathways. We must first uncover the full record kept on Havenfall before the Citadel Node can be safely approached.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Country flag *"lembatta_site_quarantine_world_complete"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_stage_9_reached"*
  - **If the following is true:**
    - Country flag *"lembatta_site_quarantine_world_complete"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.150](https://www.stnewhorizons.org/ai/events/STH_lembatta.150.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggers (1)

Events this event fires:

- [`STH_lembatta.150`](https://www.stnewhorizons.org/ai/events/STH_lembatta.150.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`)
- depth 2: [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`)
- depth 3: [Opportunity: Establish a Havenfall Monitor](https://www.stnewhorizons.org/ai/events/STH_lembatta.163.md) (`STH_lembatta.163`)
- depth 4: [Havenfall](https://www.stnewhorizons.org/ai/events/STH_lembatta.105.md) (`STH_lembatta.105`)
- depth 5: [`STH_lembatta.150`](https://www.stnewhorizons.org/ai/events/STH_lembatta.150.md)
- depth 6: [The Heart of the Veil](https://www.stnewhorizons.org/ai/events/STH_lembatta.60.md) (`STH_lembatta.60`) <- **this event**

## Flags set by this event

`lembatta_stage_9_reached`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
