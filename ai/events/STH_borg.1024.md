# Borg Threat

- **Type:** Event
- **ID:** `STH_borg.1024`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1024](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1024)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Borg Threat (text key `STH_borg.1024.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle` ([image](https://www.stnewhorizons.org/pictures/borgBattle.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Long-range sensors have detected a marked increase in Borg intelligence activity directed at our territory. The Collective has not yet committed an invasion force, but it is systematically assessing our military, technology, and population.

The window to prepare is limited. Reinforce our defences, coordinate with our neighbours, and make use of anti-adaptation measures before the Borg decide that resistance is futile.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Prepare our defences.

## Option 1 of 1: Prepare our defences.

Button text key: `STH_borg.1024.a`

## Triggered By (1)

Events that fire this event:

- [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`) - via option 1 "Assimilate \[borg_target_name_1.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_1.capital_scope.GetName\]. (Player Empire)", option 2 "Assimilate \[borg_target_name_2.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_2.capital_scope.GetName\].", option 3 "Assimilate \[borg_target_name_3.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_3.capital_scope.GetName\].", option 4 "Assimilate \[borg_target_name_4.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_4.capital_scope.GetName\]."

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [Borg Threat](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) (`STH_borg.1024`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
