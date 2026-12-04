# Gender Policy Concerns

- **Type:** Event
- **ID:** `STH_federation_flavour.121`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.121](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Gender Policy Concerns (text key `STH_federation_flavour.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Federation has insisted that we review and change our long-standing misandrist policies before we are allowed to become a Member World.

**Condition** (this text is used if):

- Misandrist: **yes**

## Description variant 2 of 2

The Federation has insisted that we review and change our long-standing misogynist policies before we are allowed to become a Member World.

**Condition** (this text is used if):

- Misogynist: **yes**

## Options (2)

1. Agree.
2. Reject.

## Option 1 of 2: Agree.

Button text key: `STH_federation_flavour.121.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Misandrist: **yes**
  - **Then do:**
    - Set country flag *"misandry_policy_accepted"*
  - **Otherwise, if:**
    - Misogynist: **yes**
  - **Then do:**
    - Set country flag *"misogyny_policy_accepted"*
  - **The source:**
    - Trigger event [STH_federation_flavour.122](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.122.md) after 7 days
  - Set country flag *"federation_integration_gender_agree"*
  - **Set Policy:**
    - Policy: Gender Rights Policy
    - Option: Gender Equality
    - Cooldown: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x2)** if Country flag *"federation_integration_gender_exception_2"* is set

### Triggers events

- [Gender Policy Reformed](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.122.md) (`STH_federation_flavour.122`)

### Flags set

`federation_integration_gender_agree`, `misandry_policy_accepted`, `misogyny_policy_accepted`

## Option 2 of 2: Reject.

Button text key: `STH_federation_flavour.121.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_federation_flavour.123](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.123.md) after 7 days
  - Set country flag *"federation_integration_gender_exception_2"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

### Triggers events

- [Gender Policy Rejected](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.123.md) (`STH_federation_flavour.123`)

### Flags set

`federation_integration_gender_exception_2`

## Triggered By (1)

Events that fire this event:

- [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`) - via option 1 "Negotiate a change of policy."

## Triggers (2)

Events this event fires:

- [Gender Policy Reformed](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.122.md) (`STH_federation_flavour.122`) - from option 1
- [Gender Policy Rejected](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.123.md) (`STH_federation_flavour.123`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`)
- depth 1: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.121.md) (`STH_federation_flavour.121`) <- **this event**
- depth 1: [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.124.md) (`STH_federation_flavour.124`)
- depth 1: [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.125.md) (`STH_federation_flavour.125`)
- depth 2: [Gender Policy Reformed](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.122.md) (`STH_federation_flavour.122`)
- depth 2: [Gender Policy Rejected](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.123.md) (`STH_federation_flavour.123`)

## Flags set by this event

`federation_integration_gender_agree`, `federation_integration_gender_exception_2`, `misandry_policy_accepted`, `misogyny_policy_accepted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
