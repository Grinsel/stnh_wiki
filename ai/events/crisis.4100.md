# Galactic Crisis Declared

- **Type:** Event
- **ID:** `crisis.4100`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4100](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** Galactic Crisis Declared (text key `crisis.4100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_crisis_declared` ([image](https://www.stnewhorizons.org/pictures/crisis_declared.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Galactic Senate has passed a resolution declaring the \[new_crisis.GetName\] a threat to all sapient life and a crisis of galactic proportions. As a consequence, the \[new_crisis.GetName\] as of today finds itself in a state of total war with the entire Community.

As Galactic Custodians, the \[custodian.GetName\] has called upon all Community members to mobilize their fleets and launch a concerted attack on \[new_crisis.GetSpeciesName\] territory: "The galaxy will not know peace until the \[new_crisis.GetSpeciesName\] menace has been dealt with once and for all."

**Condition** (this text is used if):

- **For any playable country where:**
  - Is Galactic Custodian: **yes**

## Description variant 2 of 2

The Galactic Senate has passed a resolution declaring the \[new_crisis.GetName\] a threat to all sapient life and a crisis of galactic proportions. As a consequence, the \[new_crisis.GetName\] as of today finds itself in a state of total war with the entire Community.

Representatives from the Senate have called upon all Community members to mobilize their fleets and launch a concerted attack on \[new_crisis.GetSpeciesName\] territory, declaring that "the galaxy will not know peace until the \[new_crisis.GetSpeciesName\] menace has been dealt with once and for all."

**Condition** (this text is used if):

- **None of the following:**
  - **For any playable country where:**
    - Is Galactic Custodian: **yes**

## Options (1)

1. Can their rampage be stopped?

## Option 1 of 1: Can their rampage be stopped?

Button text key: `crisis.4100.a`

## Triggered By (1)

Events that fire this event:

- [`crisis.4099`](https://www.stnewhorizons.org/ai/events/crisis.4099.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`crisis.4099`](https://www.stnewhorizons.org/ai/events/crisis.4099.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`crisis.4099`](https://www.stnewhorizons.org/ai/events/crisis.4099.md)
- depth 1: [Galactic Crisis Declared](https://www.stnewhorizons.org/ai/events/crisis.4100.md) (`crisis.4100`) <- **this event**
- depth 1: [Community Declares Us "Galactic Crisis"](https://www.stnewhorizons.org/ai/events/crisis.4105.md) (`crisis.4105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
