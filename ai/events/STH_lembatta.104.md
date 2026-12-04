# The Veil Relay

- **Type:** Event
- **ID:** `STH_lembatta.104`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.104](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.104)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Veil Relay (text key `STH_lembatta.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The object at \[From.GetName\] is no natural phenomenon. It is a surviving node in a vast subspace relay lattice, still whispering across the red giant lanes in tightly folded bursts of encrypted data. The node has been shaping signal paths, suppressing outgoing transmissions and masking interior pockets of the cluster for decades.

Whatever the Acheron mission uncovered, it lies behind a deliberate curtain. The expedition has now moved beyond salvage and into the heart of the mystery.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_site_veil_relay_complete"*
  - Trigger event [STH_lembatta.162](https://www.stnewhorizons.org/ai/events/STH_lembatta.162.md) after 1 days
  - **If the following is true:**
    - Country flag *"lembatta_stage_8_reached"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.140](https://www.stnewhorizons.org/ai/events/STH_lembatta.140.md)

## Options (2)

1. Map the relay's subspace harmonics.
2. Honor the relay team with field citations.

## Option 1 of 2: Map the relay's subspace harmonics.

Button text key: `STH_lembatta.104.a`

### Effects

- **Small Scaling Research Reward:**
  - Research Type: Physics Research

## Option 2 of 2: Honor the relay team with field citations.

Button text key: `STH_lembatta.104.b`

### Effects

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - +250 Add Experience
- Small Scaling Unity Reward: **yes**

## Triggers (2)

Events this event fires:

- [`STH_lembatta.140`](https://www.stnewhorizons.org/ai/events/STH_lembatta.140.md) - from the event's own effects (not a specific option)
- [Opportunity: Stabilize the Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.162.md) (`STH_lembatta.162`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`)
- depth 2: [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`)
- depth 3: [Opportunity: Stabilize the Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.162.md) (`STH_lembatta.162`)
- depth 4: [The Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.104.md) (`STH_lembatta.104`) <- **this event**

## Flags set by this event

`lembatta_site_veil_relay_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
