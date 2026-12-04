# Assimilation Success

- **Type:** Event
- **ID:** `STH_undine_crisis.512`
- **Listed in:** [Events > STH_undine_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-undine-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.512](https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.512)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_crisis` (faction: species_8472, category: crisis, 17 events)
- **Title:** Assimilation Success (text key `STH_undine_crisis.512.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_undine_crisis.txt`

## Description

Distinctiveness: Fluidic Space Cell Sample

Status: Assimilated

Microbial samples recovered from Fluidic Space have been assimilated. Integration of acquired distinctiveness throughout the Collective is successful. Application of isomorphic cell properties can be used to enhance nanoprobe-based construction tasks.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Country flag *"exploredFluidicSpace"* is set
- Country flag *"firstFluidicSpaceDiscovery"* is set

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- Apply modifier **"Isomorphic Nanoprobes"**

## Triggered By (1)

Events that fire this event:

- [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.511.md) (`STH_undine_crisis.511`) - via option 1 "Allocate research nodes."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.511.md) (`STH_undine_crisis.511`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.511.md) (`STH_undine_crisis.511`)
- depth 1: [Assimilation Success](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.512.md) (`STH_undine_crisis.512`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
