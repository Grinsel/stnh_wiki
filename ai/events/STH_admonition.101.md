# Strange readings from the Romulan Star

- **Type:** Event
- **ID:** `STH_admonition.101`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.101](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Strange readings from the Romulan Star (text key `STH_admonition.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], we' are getting reports across the Romulan system that the primary Star, Eisn, is behaving strangely. Solar activity appears to be up considerably and the star itself seems far more active then it should.

The majority of our leading experts tell us that it is nothing to worry about and it will pass as quickly as it begun.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"admonition_children_of_mars_started"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"romulan_homeworld"* is set
  - **The star system:**
    - Set star flag *"romulus_star_nova"*
    - **Random System Planet:**
      - **Where:**
        - Is Star: **yes**
      - Remember this globally as target *"romulan_star"*

## Options (2)

1. This is concerning.
2. It is nothing to be concerned about.

## Option 1 of 2: This is concerning.

Button text key: `STH_admonition.101.a`

### Effects

- Apply modifier **"Concerning Events"** for 90 days
- **Start Situation:**
  - Type: Romulan Supernova
  - **Target:** root

## Option 2 of 2: It is nothing to be concerned about.

Button text key: `STH_admonition.101.b`

### Effects

- ***Behind the scenes:***
  - **Start Situation:**
    - Type: Romulan Supernova
    - **Target:** root

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.100`](https://www.stnewhorizons.org/ai/events/STH_admonition.100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_admonition.100`](https://www.stnewhorizons.org/ai/events/STH_admonition.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_admonition.100`](https://www.stnewhorizons.org/ai/events/STH_admonition.100.md)
- depth 1: [Strange readings from the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.101.md) (`STH_admonition.101`) <- **this event**

## Flags set by this event

`admonition_children_of_mars_started`, `romulus_star_nova`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
