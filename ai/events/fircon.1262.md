# The Famine is Over!

- **Type:** Event
- **ID:** `fircon.1262`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1262](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1262)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** The Famine is Over! (text key `fircon.1262.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_alien_cavemen` ([image](https://www.stnewhorizons.org/pictures/alien_cavemen.webp))
- **Source file:** `first_contact_dlc_events.txt`

## Description

Our recent intervention on \[FromFrom.Owner.Capital.GetName\] yielded positive results. Utilizing our own agricultural technologies, we covertly ensured they would not starve.

Now, they have a surplus of food, so it is only right that we limit the extent of our interference by taking some for ourselves.

## Trigger Conditions

The event can only fire if:

- Target "pre ftl planet" exists
- Target "pre ftl species" exists
- Target "pre ftl country" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"society_insights"*
- **Set Predictive Observation Insight:**
  - +10 VALUE

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **Add Observation Insight Effect:**
  - +10 VALUE
  - OUTPOST: Event Target:Pre Ftl Planet.Observation Outpost
- **If the following is true:**
  - **Target "pre ftl species":**
    - Is Lithoid: **no**
- **Then do:**
  - Small Fixed Food Reward: **yes**
- **Otherwise:**
  - Small Fixed Minerals Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Observation Events Unlocked: **yes**

## Triggered By (1)

Events that fire this event:

- [Famine!](https://www.stnewhorizons.org/ai/events/fircon.1261.md) (`fircon.1261`) - via option 2 "We have a moral obligation to help."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`fircon.1260`](https://www.stnewhorizons.org/ai/events/fircon.1260.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.1260`](https://www.stnewhorizons.org/ai/events/fircon.1260.md)
- depth 1: [Famine!](https://www.stnewhorizons.org/ai/events/fircon.1261.md) (`fircon.1261`)
- depth 2: [The Famine is Over!](https://www.stnewhorizons.org/ai/events/fircon.1262.md) (`fircon.1262`) <- **this event**

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
