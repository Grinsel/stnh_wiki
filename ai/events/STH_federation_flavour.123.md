# Gender Policy Rejected

- **Type:** Event
- **ID:** `STH_federation_flavour.123`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.123](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.123)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Gender Policy Rejected (text key `STH_federation_flavour.123.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our negotiation teams working with \[From.GetName\] has confirmed our attempts to reform the misandrist empire have failed, their views are too deeply entrenched within their society. This will significantly impact their integration into the \[Root.GetName\].

**Condition** (this text is used if):

- **The source:**
  - Misandrist: **yes**

## Description variant 2 of 2

Our negotiation teams working with \[From.GetName\] has confirmed our attempts to reform the misogynist empire have failed, their views are too deeply entrenched within their society. This will significantly impact their integration into the \[Root.GetName\].

**Condition** (this text is used if):

- **The source:**
  - Misogynist: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **The source's source:**
  - -250 Add Situation Progress
  - Set Situation Locked: **no**
- ***Behind the scenes:***
  - **If the following is true:**
    - **The source:**
      - Misandrist: **yes**
  - **Then do:**
    - **Random Subject:**
      - **Where:**
        - Misogynist: OR Historically Misogynist:
      - Set country flag *"STH_federation_flavour_120"* (30 days)
      - **Randomly choose one of:**
        - **50:**
          - Trigger event [STH_federation_flavour.124](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.124.md) after 5 days
        - **50:**
  - **If the following is true:**
    - **The source:**
      - Misogynist: **yes**
  - **Then do:**
    - **Random Subject:**
      - **Where:**
        - Misandrist: OR Country flag *"betazoid_houses"* is set
      - Set country flag *"STH_federation_flavour_120"* (30 days)
      - **Randomly choose one of:**
        - **50:**
          - Trigger event [STH_federation_flavour.125](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.125.md) after 5 days
        - **50:**

### Triggers events

- [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.124.md) (`STH_federation_flavour.124`)
- [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.125.md) (`STH_federation_flavour.125`)

### Flags set

`STH_federation_flavour_120`

## Triggered By (1)

Events that fire this event:

- [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.121.md) (`STH_federation_flavour.121`) - via option 2 "Reject."

## Triggers (2)

Events this event fires:

- [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.124.md) (`STH_federation_flavour.124`) - from option 1
- [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.125.md) (`STH_federation_flavour.125`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`)
- depth 1: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.121.md) (`STH_federation_flavour.121`)
- depth 1: [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.124.md) (`STH_federation_flavour.124`)
- depth 1: [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.125.md) (`STH_federation_flavour.125`)
- depth 2: [Gender Policy Reformed](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.122.md) (`STH_federation_flavour.122`)
- depth 2: [Gender Policy Rejected](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.123.md) (`STH_federation_flavour.123`) <- **this event**

## Flags set by this event

`STH_federation_flavour_120`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
