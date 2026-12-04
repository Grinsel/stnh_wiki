# De-assimilation

- **Type:** Event
- **ID:** `STH_borg.301`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.301](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** De-assimilation (text key `STH_borg.301.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgPlanet1` ([image](https://www.stnewhorizons.org/pictures/borgPlanet1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Our forces have conquered \[FROMFROM.GetName\] from the Collective, but the challenge of handling the remaining drones on the planet is immense.

As this world was originally part of the \[FROM.GetName\], one option would be return control to the \[FROM.GetSpeciesNamePlural\]. Alternatively we could keep the world for ourselves and risk being overrun by the drone population.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications: FROM
- **FROMFROM:**
  - **Set Surveyed:**
    - Surveyed: **yes**
    - Surveyor: FROM

## Options (2)

1. \[FROMFROM.GetName\] claimed by \[ROOT.GetName\].
2. \[FROMFROM.GetName\] returned to \[FROM.GetName\].

## Option 1 of 2: \[FROMFROM.GetName\] claimed by \[ROOT.GetName\].

Button text key: `STH_borg.301.a`

### Effects

- **FROMFROM:**
  - Transfer ownership to: ROOT

## Option 2 of 2: \[FROMFROM.GetName\] returned to \[FROM.GetName\].

Button text key: `STH_borg.301.b`

### Effects

- **FROM:**
  - **FROMFROM:**
    - Transfer ownership to: The previous scope
    - Transfer control to: The previous scope
  - Apply opinion modifier *"opinion_returned_planet"* towards ROOT
  - ***Behind the scenes:***
    - Trigger event [STH_borg.303](https://www.stnewhorizons.org/ai/events/STH_borg.303.md)
- ***Behind the scenes:***
  - **The source's source:**
    - **If the following is true:**
      - starbase exists
      - **None of the following:**
        - **The star system:**
          - **Any System Planet:**
            - Is a colony
            - Has an owner
            - **Not:** Is owned by The root scope -> The source
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: The root scope -> The source

### Triggers events

- [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.303.md) (`STH_borg.303`)

## Triggered By (1)

Events that fire this event:

- [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.303.md) (`STH_borg.303`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md)
- depth 1: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.301.md) (`STH_borg.301`) <- **this event**
- depth 1: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.302.md) (`STH_borg.302`)
- depth 2: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.303.md) (`STH_borg.303`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
