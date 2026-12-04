# Stardust City Rag

- **Type:** Event
- **ID:** `STH_synthetics.11`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.11](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Stardust City Rag (text key `STH_synthetics.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_LaSirena` ([image](https://www.stnewhorizons.org/pictures/la_sirena.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The information obtained from the \[Root.capital_scope.GetName\] has allowed the crew of La Sirena to narrow down the location of \[admonition_scientist_exile_2.GetName\] to one of three potential planets. \[admonition_scientist_exile_2.GetName\] was one of the leading experts in Synthetic lifeforms and left our service following the repercussions of the devastating attack on \[romulan_nova_rescue_planet.GetName\]. If anyone knows the whereabouts of a race of organic androids then this expert would be the first individual to ask. We must travel to each location and search it by entering orbit.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"la_sirena_scientist_hide_n_seek"*
- Set country flag *"la_sirena_scientist_hide_n_seek"*
- **Random Controlled Planet:**
  - **Where:**
    - Is owned by The root scope -> The owner
    - Is a colony
    - Is not the capital
  - Set Carrier Flag: La Sirena Scientist 1 Seek 1
  - Remember this as target *"la_sirena_scientist_1_seek_1"*
- **Random Controlled Planet:**
  - **Where:**
    - Is owned by The root scope -> The owner
    - Is a colony
    - Is not the capital
    - **Not:** Has Carrier Flag: La Sirena Scientist 1 Seek 1
  - Set Carrier Flag: La Sirena Scientist 1 Seek 2
  - Remember this as target *"la_sirena_scientist_1_seek_2"*
- **If the following is true:**
  - **For any neighboring country where:**
    - **Not:** Has Closed Borders: Root
  - **Any System:**
    - **Any System Planet:**
      - Is a colony
- **Then do:**
  - **Random Neighbor Country:**
    - **Where:**
      - **Not:** Has Closed Borders: Root
    - **Random System Within Border:**
      - **Where:**
        - Has Access Fleet: Root
      - **Random Galaxy Planet:**
        - **Where:**
          - Is a colony
        - Set Carrier Flag: La Sirena Scientist 1 Seek 3
        - Remember this as target *"la_sirena_scientist_1_seek_3"*
- **Otherwise, if:**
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
    - Set Carrier Flag: La Sirena Scientist 1 Seek 3
    - Remember this as target *"la_sirena_scientist_1_seek_3"*

## Options (1)

1. Set a course.

## Option 1 of 1: Set a course.

Button text key: `STH_synthetics.11.a`

### Effects

- **Enable special project:**
  - Name: Recruit Synthetics Expert
  - Location: Event Target:La Sirena Scientist 1 Seek 1
  - Owner: Root
- **Enable special project:**
  - Name: Recruit Synthetics Expert
  - Location: Event Target:La Sirena Scientist 1 Seek 2
  - Owner: Root
- **Enable special project:**
  - Name: Recruit Synthetics Expert
  - Location: Event Target:La Sirena Scientist 1 Seek 3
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
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.10.md) (`STH_synthetics.10`)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.11.md) (`STH_synthetics.11`) <- **this event**

## Flags set by this event

`la_sirena_scientist_hide_n_seek`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
