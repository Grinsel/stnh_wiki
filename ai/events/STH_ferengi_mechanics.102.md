# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.102`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.102](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

The \[ferengiLoanOfferCandidate.GetName\] has been selected to receive the \[Root.GetName\]'s offer of a loan. To proceed, the scale of the offered loan must be determined.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengiLoanOfferCandidate"* is set
  - Remember this as target *"ferengiLoanOfferCandidate"*

## Options (6)

1. 100
2. 250
3. 500
4. 1000
5. Not enough resources to offer loan.
6. Back.

## Option 1 of 6: 100

Button text key: `STH_ferengi_mechanics.102.a`

### Shows if

The option is only shown if:

- **Any one of:**
  - **All of:**
    - **Target "ferengiLoanOfferCandidate":**
      - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
    - Has Energy Credits: Amount: at least 100
  - **All of:**
    - **Target "ferengiLoanOfferCandidate":**
      - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
    - Has Minerals: Amount: at least 100

### Effects

- ***Behind the scenes:***
  - **Target "ferengiLoanOfferCandidate":**
    - Set variable *"ferengiProposedLoanAmount"* = 100
    - Trigger event [STH_ferengi_mechanics.103](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md)

### Triggers events

- [Ferengi Loan Offer](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md) (`STH_ferengi_mechanics.103`)

## Option 2 of 6: 250

Button text key: `STH_ferengi_mechanics.102.b`

### Shows if

The option is only shown if:

- **Any one of:**
  - **All of:**
    - **Target "ferengiLoanOfferCandidate":**
      - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
    - Has Energy Credits: Amount: at least 250
  - **All of:**
    - **Target "ferengiLoanOfferCandidate":**
      - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
    - Has Minerals: Amount: at least 250

### Effects

- ***Behind the scenes:***
  - **Target "ferengiLoanOfferCandidate":**
    - Set variable *"ferengiProposedLoanAmount"* = 250
    - Trigger event [STH_ferengi_mechanics.103](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md)

### Triggers events

- [Ferengi Loan Offer](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md) (`STH_ferengi_mechanics.103`)

## Option 3 of 6: 500

Button text key: `STH_ferengi_mechanics.102.c`

### Shows if

The option is only shown if:

- **Any one of:**
  - **All of:**
    - **Target "ferengiLoanOfferCandidate":**
      - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
    - Has Energy Credits: Amount: at least 500
  - **All of:**
    - **Target "ferengiLoanOfferCandidate":**
      - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
    - Has Minerals: Amount: at least 500

### Effects

- ***Behind the scenes:***
  - **Target "ferengiLoanOfferCandidate":**
    - Set variable *"ferengiProposedLoanAmount"* = 500
    - Trigger event [STH_ferengi_mechanics.103](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md)

### Triggers events

- [Ferengi Loan Offer](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md) (`STH_ferengi_mechanics.103`)

## Option 4 of 6: 1000

Button text key: `STH_ferengi_mechanics.102.d`

### Shows if

The option is only shown if:

- **Any one of:**
  - **All of:**
    - **Target "ferengiLoanOfferCandidate":**
      - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
    - Has Energy Credits: Amount: at least 1000
  - **All of:**
    - **Target "ferengiLoanOfferCandidate":**
      - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
    - Has Minerals: Amount: at least 1000

### Effects

- ***Behind the scenes:***
  - **Target "ferengiLoanOfferCandidate":**
    - Set variable *"ferengiProposedLoanAmount"* = 1000
    - Trigger event [STH_ferengi_mechanics.103](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md)

### Triggers events

- [Ferengi Loan Offer](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md) (`STH_ferengi_mechanics.103`)

## Option 5 of 6: Not enough resources to offer loan.

Button text key: `STH_ferengi_mechanics.102.e`

### Shows if

The option is only shown if:

- **Any one of:**
  - Has Energy Credits: Amount: fewer than 100
  - Has Minerals: Amount: fewer than 100

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.101](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md)
  - **Target "ferengiLoanOfferCandidate":**
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`)

## Option 6 of 6: Back.

Button text key: `STH_ferengi_mechanics.102.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.101](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md)
  - **Target "ferengiLoanOfferCandidate":**
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`)

## Triggered By (1)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`) - via option 1 "Energy Credits.", option 2 "Minerals."

## Triggers (2)

Events this event fires:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`) - from option 5, option 6
- [Ferengi Loan Offer](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md) (`STH_ferengi_mechanics.103`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`)
- depth 4: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.102.md) (`STH_ferengi_mechanics.102`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
