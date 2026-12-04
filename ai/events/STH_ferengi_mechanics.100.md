# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.100`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.100](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

Few foreign powers would wish to place themselves in debt to the \[Root.GetName\], but the allure of short-term gain is often enough to persuade them to do just that.

By transferring resources from the \[Root.GetName\] treasury to our neighbours, \[Root.GetRulerTitle\] \[Root.GetRulerName\] can extract significant interest payments on top of the initial loan amounts.

All that is needed is to select a candidate to offer the loan to.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country flag *"ferengiLoanOfferCandidate"* is set
  - Remove country flag *"ferengiLoanOfferCandidate"*
- **Pick a random country:**
  - **Where:**
    - Valid Loan Target: **yes**
  - Remember this as target *"ferengiLoanOfferCandidate1"*
- **Pick a random country:**
  - **Where:**
    - Valid Loan Target: **yes**
    - **None of these:**
      - Is Country: Event Target:FerengiLoanOfferCandidate1
      - Is Country: Root
  - Remember this as target *"ferengiLoanOfferCandidate2"*
- **Pick a random country:**
  - **Where:**
    - Valid Loan Target: **yes**
    - **None of these:**
      - Is Country: Event Target:FerengiLoanOfferCandidate1
      - Is Country: Event Target:FerengiLoanOfferCandidate2
      - Is Country: Root
  - Remember this as target *"ferengiLoanOfferCandidate3"*
- **Pick a random country:**
  - **Where:**
    - Valid Loan Target: **yes**
    - **None of these:**
      - Is Country: Event Target:FerengiLoanOfferCandidate1
      - Is Country: Event Target:FerengiLoanOfferCandidate2
      - Is Country: Event Target:FerengiLoanOfferCandidate3
      - Is Country: Root
  - Remember this as target *"ferengiLoanOfferCandidate4"*

## Options (6)

1. Request a new list of candidates.
2. \[ferengiLoanOfferCandidate1.GetName\].
3. \[ferengiLoanOfferCandidate2.GetName\].
4. \[ferengiLoanOfferCandidate3.GetName\].
5. \[ferengiLoanOfferCandidate4.GetName\].
6. Back.

## Option 1 of 6: Request a new list of candidates.

Button text key: `STH_ferengi_mechanics.100.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.100](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`)

## Option 2 of 6: \[ferengiLoanOfferCandidate1.GetName\].

Button text key: `STH_ferengi_mechanics.100.b`

### Shows if

The option is only shown if:

- Target "ferengiLoanOfferCandidate1" exists

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "ferengiLoanOfferCandidate1" exists
  - **Then do:**
    - **Target "ferengiLoanOfferCandidate1":**
      - Set country flag *"ferengiLoanOfferCandidate"*
    - Trigger event [STH_ferengi_mechanics.101](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if Target "ferengiLoanOfferCandidate1" exists

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`)

### Flags set

`ferengiLoanOfferCandidate`

## Option 3 of 6: \[ferengiLoanOfferCandidate2.GetName\].

Button text key: `STH_ferengi_mechanics.100.c`

### Shows if

The option is only shown if:

- Target "ferengiLoanOfferCandidate2" exists

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "ferengiLoanOfferCandidate2" exists
  - **Then do:**
    - **Target "ferengiLoanOfferCandidate2":**
      - Set country flag *"ferengiLoanOfferCandidate"*
    - Trigger event [STH_ferengi_mechanics.101](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if Target "ferengiLoanOfferCandidate2" exists

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`)

### Flags set

`ferengiLoanOfferCandidate`

## Option 4 of 6: \[ferengiLoanOfferCandidate3.GetName\].

Button text key: `STH_ferengi_mechanics.100.d`

### Shows if

The option is only shown if:

- Target "ferengiLoanOfferCandidate3" exists

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "ferengiLoanOfferCandidate3" exists
  - **Then do:**
    - **Target "ferengiLoanOfferCandidate3":**
      - Set country flag *"ferengiLoanOfferCandidate"*
    - Trigger event [STH_ferengi_mechanics.101](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if Target "ferengiLoanOfferCandidate3" exists

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`)

### Flags set

`ferengiLoanOfferCandidate`

## Option 5 of 6: \[ferengiLoanOfferCandidate4.GetName\].

Button text key: `STH_ferengi_mechanics.100.e`

### Shows if

The option is only shown if:

- Target "ferengiLoanOfferCandidate4" exists

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "ferengiLoanOfferCandidate4" exists
  - **Then do:**
    - **Target "ferengiLoanOfferCandidate4":**
      - Set country flag *"ferengiLoanOfferCandidate"*
    - Trigger event [STH_ferengi_mechanics.101](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if Target "ferengiLoanOfferCandidate4" exists

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`)

### Flags set

`ferengiLoanOfferCandidate`

## Option 6 of 6: Back.

Button text key: `STH_ferengi_mechanics.100.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.2](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)

## Triggered By (4)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`) - via option 1 "Request a new list of candidates."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`) - via option 3 "Back."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md) (`STH_ferengi_mechanics.106`) - via option 1 "Unfortunate."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.107.md) (`STH_ferengi_mechanics.107`) - via option 1 "Unfortunate."

## Triggers (3)

Events this event fires:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) - from option 6
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`) - from option 1
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`) - from option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`) <- **this event**

## Flags set by this event

`ferengiLoanOfferCandidate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
