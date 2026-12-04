# The prey was too cunning

- **Type:** Event
- **ID:** `STH_hirogen_mechanics.5`
- **Listed in:** [Events > STH_hirogen_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hirogen-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hirogen_mechanics&selectedEvent=STH_hirogen_mechanics.5](https://www.stnewhorizons.org/events.html?namespace=STH_hirogen_mechanics&selectedEvent=STH_hirogen_mechanics.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hirogen_mechanics` (faction: hirogen, category: misc, 5 events)
- **Title:** The prey was too cunning (text key `STH_hirogen_mechanics.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_hunter_mechanics_prey_pop_planet`
- **Picture:** `sth_GFX_evt_hirogenworried` ([image](https://www.stnewhorizons.org/pictures/hirogenworried.webp))
- **Source file:** `STH_hirogen_mechanics.txt`

## Description

Our great hunt on \[STH_hunter_mechanics_prey_pop_planet.GetName\] has failed as the most cunning prey was able to escape from our hunters this time around.

## Trigger Conditions

The event can only fire if:

- Country flag *"hirogen_hunters"* is set
- Uses Farmer Hunter: **yes**

## Options (1)

1. We have failed.

## Option 1 of 1: We have failed.

Button text key: `STH_hirogen_mechanics.5.a`

### Effects

- **Target "STH hunter mechanics prey pop planet":**
  - Apply modifier **"Failed Hunt"** for 730 days, true days

## Triggered By (1)

Events that fire this event:

- [We have exhausted a group of prey...](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.2.md) (`STH_hirogen_mechanics.2`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_hirogen_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hirogen_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.1.md)
- depth 1: [We have exhausted a group of prey...](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.2.md) (`STH_hirogen_mechanics.2`)
- depth 2: [The hunt goes well](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.3.md) (`STH_hirogen_mechanics.3`)
- depth 2: [The hunt is successful](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.4.md) (`STH_hirogen_mechanics.4`)
- depth 2: [The prey was too cunning](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.5.md) (`STH_hirogen_mechanics.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
