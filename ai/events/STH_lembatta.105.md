# Havenfall

- **Type:** Event
- **ID:** `STH_lembatta.105`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.105](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.105)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** Havenfall (text key `STH_lembatta.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

Havenfall was not a colony, but a waystation built around fear. Beneath its toxic storms lie sealed bunkers, triage wards, and the final coherent logs of the Acheron expedition. They speak of the Ashen Bloom, a subspace-reactive bio-engineered pathogen uncovered in the cluster and judged too dangerous to expose to the wider galaxy.

The survivors fought bitterly over what should be done with the discovery. One faction wanted to report it and withdraw. Another wanted to study it. In the end they did neither. They stayed behind, strengthened the Veil, and consigned themselves to obscurity to keep the cluster sealed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_site_quarantine_world_complete"*
  - Trigger event [STH_lembatta.163](https://www.stnewhorizons.org/ai/events/STH_lembatta.163.md) after 1 days
  - **If the following is true:**
    - **Not:** Country flag *"lembatta_onferin_revealed"* is set
  - **Then do:**
    - Set country flag *"lembatta_onferin_revealed"*
    - Trigger event [STH_lembatta.107](https://www.stnewhorizons.org/ai/events/STH_lembatta.107.md) after 1 days
  - **If the following is true:**
    - Country flag *"lembatta_stage_9_reached"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.150](https://www.stnewhorizons.org/ai/events/STH_lembatta.150.md)

## Options (2)

1. Analyze the quarantine records.
2. Preserve the Havenfall archive.

## Option 1 of 2: Analyze the quarantine records.

Button text key: `STH_lembatta.105.a`

### Effects

- **Small Scaling Research Reward:**
  - Research Type: Society Research

## Option 2 of 2: Preserve the Havenfall archive.

Button text key: `STH_lembatta.105.b`

### Effects

- Small Artifacts Reward: **yes**

## Triggers (3)

Events this event fires:

- [The Onferin Revelation](https://www.stnewhorizons.org/ai/events/STH_lembatta.107.md) (`STH_lembatta.107`) - from the event's own effects (not a specific option)
- [`STH_lembatta.150`](https://www.stnewhorizons.org/ai/events/STH_lembatta.150.md) - from the event's own effects (not a specific option)
- [Opportunity: Establish a Havenfall Monitor](https://www.stnewhorizons.org/ai/events/STH_lembatta.163.md) (`STH_lembatta.163`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`)
- depth 2: [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`)
- depth 3: [Opportunity: Establish a Havenfall Monitor](https://www.stnewhorizons.org/ai/events/STH_lembatta.163.md) (`STH_lembatta.163`)
- depth 4: [Havenfall](https://www.stnewhorizons.org/ai/events/STH_lembatta.105.md) (`STH_lembatta.105`) <- **this event**

## Flags set by this event

`lembatta_onferin_revealed`, `lembatta_site_quarantine_world_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
