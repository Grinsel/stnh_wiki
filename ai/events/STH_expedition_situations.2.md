# Star Cluster Expeditions

- **Type:** Event
- **ID:** `STH_expedition_situations.2`
- **Listed in:** [Events > STH_expedition_situations](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-situations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.2](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_situations` (faction: generic, category: misc, 6 events)
- **Title:** Star Cluster Expeditions (text key `STH_expedition.9999.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_StarCluster` ([image](https://www.stnewhorizons.org/pictures/star_cluster.webp))
- **Source file:** `STH_expedition_situation_events.txt`

## Description

The Lembatta Cluster is a stellar cluster located near the border between the United Federation of Planets and the Klingon Empire, consisted mainly of large, old red giants, giving the Cluster its distinctive red colour.

The cluster emits high levels of radiation, which would normally make travel across the cluster impossible, however our science and expeditionary teams believe that we have sufficent technology levels to safely explore the cluster.

## Trigger Conditions

The event can only fire if:

- Has Lembatta Cluster Access: **yes**
- **Not:** Country flag *"lembatta_expedition_project_offered"* is set
- **Not:** Country flag *"lembatta_expedition_situation_completed"* is set
- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Expedition to the Lembatta Cluster

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Lembatta Cluster Gateway
  - Remember this as target *"lembatta_cluster_gateway"*

## Options (2)

1. Begin Lembatta Exploration.
2. Now is not the time.

## Option 1 of 2: Begin Lembatta Exploration.

Button text key: `STH_expedition.9999.a`

### Effects

- Set country flag *"lembatta_expedition_project_offered"*
- **Enable special project:**
  - Name: Lembatta Cluster Expedition
  - Location: Event Target:Lembatta Cluster Gateway
  - Owner: Root

### Flags set

`lembatta_expedition_project_offered`

## Option 2 of 2: Now is not the time.

Button text key: `STH_expedition.9999.z`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_situations.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_expedition_situations.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition_situations.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.1.md)
- depth 1: [Star Cluster Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.2.md) (`STH_expedition_situations.2`) <- **this event**

## Flags set by this event

`lembatta_expedition_project_offered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
