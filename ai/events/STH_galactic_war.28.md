# War between Cardassia and the Federation

- **Type:** Event
- **ID:** `STH_galactic_war.28`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.28](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** War between Cardassia and the Federation (text key `STH_galactic_war.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ufp_card_war_1` ([image](https://www.stnewhorizons.org/pictures/ufp_card_war.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

After months of speculation and rising hostility open warfare has been declared between Starfleet and Cardassia Prime following the invasion of one of their border colonies by Cardassian forces.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"cardassian_union"* is set
  - Country flag *"undine_vanguard"* is set
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (2)

Events that fire this event:

- [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`) - via option 1 "Prepare for War."
- [`STH_galactic_war.32`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.32.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`)
- depth 1: [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`)
- depth 2: [War between Cardassia and the Federation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.28.md) (`STH_galactic_war.28`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
