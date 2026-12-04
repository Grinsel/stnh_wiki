# Assimilation Success

- **Type:** Event
- **ID:** `STH_undine_crisis.522`
- **Listed in:** [Events > STH_undine_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-undine-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.522](https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.522)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_crisis` (faction: species_8472, category: crisis, 17 events)
- **Title:** Assimilation Success (text key `STH_undine_crisis.522.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_undine_crisis.txt`

## Description

Distinctiveness: Fluidic Space Reef Sample

Status: Assimilated

Successful assimilation of Fluidic Space macroorganism confirmed. Distributing genetic data. Configuring large-scale maturation chambers. Deployment of assimilated organic structures will augment expansion of Collective-controlled spatial grids.

You may now freely construct Biosynthetic Cores, which may be upgraded into Subcomplexes.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Country flag *"exploredFluidicSpace"* is set
- Country flag *"secondFluidicSpaceDiscovery"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"can_build_subcomplex_base"*

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

## Triggered By (1)

Events that fire this event:

- [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) (`STH_undine_crisis.521`) - via option 1 "Allocate research nodes."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) (`STH_undine_crisis.521`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) (`STH_undine_crisis.521`)
- depth 1: [Assimilation Success](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.522.md) (`STH_undine_crisis.522`) <- **this event**

## Flags set by this event

`can_build_subcomplex_base`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
