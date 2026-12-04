# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.101`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.101](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

The \[ferengiLoanOfferCandidate.GetName\] has been selected to receive the \[Root.GetName\]'s offer of a loan. To proceed, the currency of the offered loan must be determined.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengiLoanOfferCandidate"* is set
  - Remember this as target *"ferengiLoanOfferCandidate"*

## Options (3)

1. Energy Credits.
2. Minerals.
3. Back.

## Option 1 of 3: Energy Credits.

Button text key: `STH_ferengi_mechanics.101.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.102](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.102.md)
  - **Target "ferengiLoanOfferCandidate":**
    - Set country flag *"ferengiLoanOfferCandidateEnergy"*
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.102.md) (`STH_ferengi_mechanics.102`)

### Flags set

`ferengiLoanOfferCandidateEnergy`

## Option 2 of 3: Minerals.

Button text key: `STH_ferengi_mechanics.101.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.102](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.102.md)
  - **Target "ferengiLoanOfferCandidate":**
    - Set country flag *"ferengiLoanOfferCandidateMinerals"*
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.102.md) (`STH_ferengi_mechanics.102`)

### Flags set

`ferengiLoanOfferCandidateMinerals`

## Option 3 of 3: Back.

Button text key: `STH_ferengi_mechanics.101.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.100](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md)
  - **Target "ferengiLoanOfferCandidate":**
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`)

## Triggered By (2)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`) - via option 2 "\[ferengiLoanOfferCandidate1.GetName\].", option 3 "\[ferengiLoanOfferCandidate2.GetName\].", option 4 "\[ferengiLoanOfferCandidate3.GetName\].", option 5 "\[ferengiLoanOfferCandidate4.GetName\]."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.102.md) (`STH_ferengi_mechanics.102`) - via option 5 "Not enough resources to offer loan.", option 6 "Back."

## Triggers (2)

Events this event fires:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`) - from option 3
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.102.md) (`STH_ferengi_mechanics.102`) - from option 1, option 2

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`) <- **this event**

## Flags set by this event

`ferengiLoanOfferCandidateEnergy`, `ferengiLoanOfferCandidateMinerals`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
