# \[From.GetName\] - \[FromFrom.GetName\] Mediation

- **Type:** Event
- **ID:** `theFederation.130`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.130](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.130)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[From.GetName\] - \[FromFrom.GetName\] Mediation (text key `theFederation.130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

Our failure to honour our commitment to mediate the dispute between the \[From.GetName\] and the \[FromFrom.GetName\] by facilitating a conference on \[FromFromFrom.GetName\] has damaged our relations with both parties, who have seen their trust in us eroded.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Trigger event [theFederation.132](https://www.stnewhorizons.org/ai/events/theFederation.132.md)
- **The source's source:**
  - Trigger event [theFederation.132](https://www.stnewhorizons.org/ai/events/theFederation.132.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `theFederation.130.a`

### Effects

- **The source:**
  - **Add Trust:**
    - `amount = -20`
    - Who: Root
- **The source's source:**
  - **Add Trust:**
    - `amount = -20`
    - Who: Root

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.132.md) (`theFederation.132`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [\[From.GetName\] - \[FromFrom.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.130.md) (`theFederation.130`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[From.GetName\] - \[FromFrom.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.130.md) (`theFederation.130`) <- **this event**
- depth 1: [\[From.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.132.md) (`theFederation.132`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
