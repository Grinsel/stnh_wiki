# The hunt is successful

- **Type:** Event
- **ID:** `STH_hirogen_mechanics.4`
- **Listed in:** [Events > STH_hirogen_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hirogen-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hirogen_mechanics&selectedEvent=STH_hirogen_mechanics.4](https://www.stnewhorizons.org/events.html?namespace=STH_hirogen_mechanics&selectedEvent=STH_hirogen_mechanics.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hirogen_mechanics` (faction: hirogen, category: misc, 5 events)
- **Title:** The hunt is successful (text key `STH_hirogen_mechanics.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_hunter_mechanics_prey_pop_planet`
- **Picture:** `sth_GFX_evt_hirogenhunt` ([image](https://www.stnewhorizons.org/pictures/hirogenhunt.webp))
- **Source file:** `STH_hirogen_mechanics.txt`

## Description

We have completed a large scale hunt on \[STH_hunter_mechanics_prey_pop_planet.GetName\].

Unfortunately the prey did not offer much challenge for our hunters this time.

## Trigger Conditions

The event can only fire if:

- Country flag *"hirogen_hunters"* is set
- Uses Farmer Hunter: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "STH hunter mechanics prey pop" exists
- **Then do:**
  - **Target "STH hunter mechanics prey pop":**
    - **Kill Assigned Pop Amount:**
      - `amount = 1`

## Options (2)

1. Our hunters are strong.
2. The prey was weak.

## Option 1 of 2: Our hunters are strong.

Button text key: `STH_hirogen_mechanics.4.a`

### Effects

- Small Scaling Luxuries Reward: **yes**

## Option 2 of 2: The prey was weak.

Button text key: `STH_hirogen_mechanics.4.b`

### Effects

- Small Scaling Society Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [We have exhausted a group of prey...](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.2.md) (`STH_hirogen_mechanics.2`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_hirogen_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hirogen_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.1.md)
- depth 1: [We have exhausted a group of prey...](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.2.md) (`STH_hirogen_mechanics.2`)
- depth 2: [The hunt goes well](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.3.md) (`STH_hirogen_mechanics.3`)
- depth 2: [The hunt is successful](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.4.md) (`STH_hirogen_mechanics.4`) <- **this event**
- depth 2: [The prey was too cunning](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.5.md) (`STH_hirogen_mechanics.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
