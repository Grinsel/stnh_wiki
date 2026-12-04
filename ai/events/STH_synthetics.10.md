# Stardust City Rag

- **Type:** Event
- **ID:** `STH_synthetics.10`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.10](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Stardust City Rag (text key `STH_synthetics.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_LaSirena2` ([image](https://www.stnewhorizons.org/pictures/la_sirena2.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The information obtained from the \[Root.capital_scope.GetName\] has allowed the crew of La Sirena to obtain the location of the scientist in hiding. \[admonition_scientist_exile_2.GetName\] was one of the leading experts in Synthetic lifeforms and left our service following the repercussions of the devastating attack on \[romulan_nova_rescue_planet.GetName\].

If anyone knows the whereabouts of a race of organic androids then this expert would be the first individual to ask. The answers we seek may well be found on \[la_sirena_scientist_1_destination.GetName\], the La Sirena must travel their and enter the planets orbit to begin the search.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Random System Planet Colony:**
    - **Where:**
      - Is not the capital
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 1000`
        - Has Carrier Flag: Planet Freecloud
      - **Modifier:**
        - `factor = 10`
        - Has Carrier Flag: Planet Crime Flag
    - Set Carrier Flag: La Sirena Scientist 1 Destination
    - Remember this globally as target *"la_sirena_scientist_1_destination"*
- **If the following is true:**
  - **Not:** Target "la sirena scientist 1 destination" exists
  - **For any owned planet where:**
    - Is a colony
    - Is not the capital
    - Is owned by The root scope -> The owner
- **Then do:**
  - **Random Controlled Planet:**
    - **Where:**
      - Is owned by The root scope -> The owner
      - Is a colony
      - Is not the capital
    - Set Carrier Flag: La Sirena Scientist 1 Destination
    - Remember this as target *"la_sirena_scientist_1_destination"*

## Options (1)

1. Set a course.

## Option 1 of 1: Set a course.

Button text key: `STH_synthetics.10.a`

### Effects

- **Enable special project:**
  - Name: Recruit Synthetics Expert
  - Location: Event Target:La Sirena Scientist 1 Destination
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`)
- depth 1: [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`)
- depth 1: [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`)
- depth 2: [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`)
- depth 3: [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.10.md) (`STH_synthetics.10`) <- **this event**
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.11.md) (`STH_synthetics.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
