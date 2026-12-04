# Raiding Force Defeated

- **Type:** Event
- **ID:** `STH_pirate.31`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.31](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Raiding Force Defeated (text key `STH_pirate.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_pirate_events.txt`

## Description

Our raiding fleet has been destroyed without achieving their goal of pirating and plundering.

We shall soon see if our target now turns and seeks revenge on us.

## Options (1)

1. You win some, you lose some.

## Option 1 of 1: You win some, you lose some.

Button text key: `STH_pirate.31.a`

### Effects

- Remove country flag *"raiding_country_overlord"*

## Triggered By (1)

Events that fire this event:

- [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.30.md) (`STH_pirate.30`) - via option 1 "Keep the loot for ourselves.", option 2 "Return the loot."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.30.md) (`STH_pirate.30`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.30.md) (`STH_pirate.30`)
- depth 1: [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.31.md) (`STH_pirate.31`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
