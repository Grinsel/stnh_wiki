# Criminal Underworld Concerns

- **Type:** Event
- **ID:** `STH_federation_flavour.132`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.132](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.132)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Criminal Underworld Concerns (text key `STH_federation_flavour.132.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Federation have agreed to fund programs, education initiates and policing projects to clear the criminal elements from our society, if we agree to support.

**Condition** (this text is used if):

- Country flag *"situation_federation_membership_fund_education"* is set

## Description variant 2 of 2

The Federation has demanded that we agree to remove the criminal organizations from our empire in exchange for continued talks to join the Federation.

**Condition** (this text is used if):

- Country flag *"situation_federation_membership_fund_demand"* is set

## Options (3)

1. Accept the request.
2. Demand a bribe.
3. Accept the request.

## Option 1 of 3: Accept the request.

Button text key: `STH_federation_flavour.132.a`

### Effects

- Force Remove Civic: Criminal Heritage
- **From:**
  - ***Behind the scenes:***
    - Trigger event [STH_federation_flavour.133](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) after 3 days (random delay up to 1 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 30`
- **More likely (x2)** if
  - **The source's source:**
    - Current Situation Approach: Integrate the new member state.
- **More likely (x3)** if
  - **The source's source:**
    - Current Situation Approach: Send in additional diplomats.

### Triggers events

- [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) (`STH_federation_flavour.133`)

## Option 2 of 3: Demand a bribe.

Button text key: `STH_federation_flavour.132.b`

### Effects

- **From:**
  - ***Behind the scenes:***
    - Trigger event [STH_federation_flavour.134](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.134.md) after 3 days (random delay up to 1 days)
- Set country flag *"federation_membership_temp"* (20 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x2)** if
  - **The source's source:**
    - Current Situation Approach: Integrate the new member state.
- **More likely (x3)** if
  - **The source's source:**
    - Current Situation Approach: Send in additional diplomats.

### Triggers events

- [Bribe Requested](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.134.md) (`STH_federation_flavour.134`)

### Flags set

`federation_membership_temp`

## Option 3 of 3: Accept the request.

Button text key: `STH_federation_flavour.132.a`

### Effects

- **From:**
  - ***Behind the scenes:***
    - Trigger event [STH_federation_flavour.135](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.135.md) after 3 days (random delay up to 1 days)
- Set country flag *"federation_membership_temp"* (20 days)

### Triggers events

- [\[temp_target.GetName\] refuse to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.135.md) (`STH_federation_flavour.135`)

### Flags set

`federation_membership_temp`

## Triggered By (1)

Events that fire this event:

- [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`) - via option 1 "Support Clean-up Activities."

## Triggers (3)

Events this event fires:

- [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) (`STH_federation_flavour.133`) - from option 1
- [Bribe Requested](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.134.md) (`STH_federation_flavour.134`) - from option 2
- [\[temp_target.GetName\] refuse to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.135.md) (`STH_federation_flavour.135`) - from option 3

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`)
- depth 1: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.132.md) (`STH_federation_flavour.132`) <- **this event**
- depth 1: [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) (`STH_federation_flavour.133`)
- depth 1: [Message from Member World](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.136.md) (`STH_federation_flavour.136`)
- depth 2: [Bribe Requested](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.134.md) (`STH_federation_flavour.134`)
- depth 2: [\[temp_target.GetName\] refuse to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.135.md) (`STH_federation_flavour.135`)
- depth 2: [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.137.md) (`STH_federation_flavour.137`)
- depth 3: [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.138.md) (`STH_federation_flavour.138`)
- depth 4: [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.139.md) (`STH_federation_flavour.139`)
- depth 4: [\[temp_target.GetName\] refuses to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.140.md) (`STH_federation_flavour.140`)

## Flags set by this event

`federation_membership_temp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
