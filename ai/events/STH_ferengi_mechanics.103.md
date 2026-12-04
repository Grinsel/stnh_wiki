# Ferengi Loan Offer

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.103`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.103](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Loan Offer (text key `STH_ferengi_mechanics.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

The \[ferengi_alliance.GetName\] have proposed to offer the \[Root.GetName\] a loan of 100 energy credits, to be repayable in installments of 11 energy credits per standard month.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration has discussed the costs and benefits of the offer, but the decision must now be made.

**Condition** (this text is used if):

- Country flag *"ferengiLoanOfferCandidateEnergy"* is set
- Set variable *"ferengiProposedLoanAmount"* = 100

## Description variant 2 of 8

The \[ferengi_alliance.GetName\] have proposed to offer the \[Root.GetName\] a loan of 250 energy credits, to be repayable in installments of 11 energy credits per standard month.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration has discussed the costs and benefits of the offer, but the decision must now be made.

**Condition** (this text is used if):

- Country flag *"ferengiLoanOfferCandidateEnergy"* is set
- Set variable *"ferengiProposedLoanAmount"* = 250

## Description variant 3 of 8

The \[ferengi_alliance.GetName\] have proposed to offer the \[Root.GetName\] a loan of 500 energy credits, to be repayable in installments of 11 energy credits per standard month.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration has discussed the costs and benefits of the offer, but the decision must now be made.

**Condition** (this text is used if):

- Country flag *"ferengiLoanOfferCandidateEnergy"* is set
- Set variable *"ferengiProposedLoanAmount"* = 500

## Description variant 4 of 8

The \[ferengi_alliance.GetName\] have proposed to offer the \[Root.GetName\] a loan of 1000 energy credits, to be repayable in installments of 11 energy credits per standard month.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration has discussed the costs and benefits of the offer, but the decision must now be made.

**Condition** (this text is used if):

- Country flag *"ferengiLoanOfferCandidateEnergy"* is set
- Set variable *"ferengiProposedLoanAmount"* = 1000

## Description variant 5 of 8

The \[ferengi_alliance.GetName\] have proposed to offer the \[Root.GetName\] a loan of 100 minerals, to be repayable in installments of 11 minerals per standard month.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration has discussed the costs and benefits of the offer, but the decision must now be made.

**Condition** (this text is used if):

- Country flag *"ferengiLoanOfferCandidateMinerals"* is set
- Set variable *"ferengiProposedLoanAmount"* = 100

## Description variant 6 of 8

The \[ferengi_alliance.GetName\] have proposed to offer the \[Root.GetName\] a loan of 250 minerals, to be repayable in installments of 11 minerals per standard month.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration has discussed the costs and benefits of the offer, but the decision must now be made.

**Condition** (this text is used if):

- Country flag *"ferengiLoanOfferCandidateMinerals"* is set
- Set variable *"ferengiProposedLoanAmount"* = 250

## Description variant 7 of 8

The \[ferengi_alliance.GetName\] have proposed to offer the \[Root.GetName\] a loan of 500 minerals, to be repayable in installments of 11 minerals per standard month.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration has discussed the costs and benefits of the offer, but the decision must now be made.

**Condition** (this text is used if):

- Country flag *"ferengiLoanOfferCandidateMinerals"* is set
- Set variable *"ferengiProposedLoanAmount"* = 500

## Description variant 8 of 8

The \[ferengi_alliance.GetName\] have proposed to offer the \[Root.GetName\] a loan of 1000 minerals, to be repayable in installments of 11 minerals per standard month.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration has discussed the costs and benefits of the offer, but the decision must now be made.

**Condition** (this text is used if):

- Country flag *"ferengiLoanOfferCandidateMinerals"* is set
- Set variable *"ferengiProposedLoanAmount"* = 1000

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
  - Remember this as target *"ferengi_alliance"*

## Options (2)

1. Accept the loan.
2. Reject the loan.

## Option 1 of 2: Accept the loan.

Button text key: `STH_ferengi_mechanics.103.a`

### Effects

- **If the following is true:**
  - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 100
  - **Target "ferengi alliance":**
    - Has Energy Credits: Amount: at least 100
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md)
      - Small Fixed Energy Cost: **yes**
    - Set variable *"ferengiEnergyLoanAmount"* = 100
    - Set variable *"ferengiProposedLoanAmount"* = 0
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Trigger event [STH_ferengi_mechanics.104](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) after 30 days
  - Small Fixed Energy Reward: **yes**
  - Remove modifier **"Energy Loan Repayment"**
  - Apply modifier **"Energy Loan Repayment"** for 35 days
- **Otherwise, if:**
  - **Target "ferengi alliance":**
    - Has Energy Credits: Amount: fewer than 100
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 100
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md)
  - Set variable *"ferengiProposedLoanAmount"* = 0
  - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
  - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
- **If the following is true:**
  - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 250
  - **Target "ferengi alliance":**
    - Has Energy Credits: Amount: at least 250
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md)
      - Gain Energy Credits -250
    - Set variable *"ferengiEnergyLoanAmount"* = 250
    - Set variable *"ferengiProposedLoanAmount"* = 0
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Trigger event [STH_ferengi_mechanics.104](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) after 30 days
  - Gain Energy Credits +250
  - Remove modifier **"Energy Loan Repayment"**
  - Apply modifier **"Energy Loan Repayment"** for 35 days
- **Otherwise, if:**
  - **Target "ferengi alliance":**
    - Has Energy Credits: Amount: fewer than 250
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 250
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md)
  - Set variable *"ferengiProposedLoanAmount"* = 0
  - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
  - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
- **If the following is true:**
  - **Target "ferengi alliance":**
    - Has Energy Credits: Amount: at least 500
  - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 500
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md)
      - Large Fixed Energy Cost: **yes**
    - Set variable *"ferengiEnergyLoanAmount"* = 500
    - Set variable *"ferengiProposedLoanAmount"* = 0
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Trigger event [STH_ferengi_mechanics.104](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) after 30 days
  - Medium Plus Fixed Energy Reward: **yes**
  - Remove modifier **"Energy Loan Repayment"**
  - Apply modifier **"Energy Loan Repayment"** for 35 days
- **Otherwise, if:**
  - **Target "ferengi alliance":**
    - Has Energy Credits: Amount: fewer than 500
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 500
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md)
  - Set variable *"ferengiProposedLoanAmount"* = 0
  - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
  - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
- **If the following is true:**
  - **Target "ferengi alliance":**
    - Has Energy Credits: Amount: at least 1000
  - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 1000
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md)
      - Huge Fixed Energy Cost: **yes**
    - Set variable *"ferengiEnergyLoanAmount"* = 1000
    - Set variable *"ferengiProposedLoanAmount"* = 0
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Trigger event [STH_ferengi_mechanics.104](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) after 30 days
  - Large Fixed Energy Reward: **yes**
  - Remove modifier **"Energy Loan Repayment"**
  - Apply modifier **"Energy Loan Repayment"** for 35 days
- **Otherwise, if:**
  - **Target "ferengi alliance":**
    - Has Energy Credits: Amount: fewer than 1000
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 1000
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md)
  - Set variable *"ferengiProposedLoanAmount"* = 0
  - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
  - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
- **If the following is true:**
  - **Target "ferengi alliance":**
    - Has Minerals: Amount: at least 100
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 100
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md)
      - Gain Minerals -100
    - Set variable *"ferengiMineralsLoanAmount"* = 100
    - Set variable *"ferengiProposedLoanAmount"* = 0
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Trigger event [STH_ferengi_mechanics.104](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) after 30 days
  - Small Fixed Minerals Reward: **yes**
  - Remove modifier **"Minerals Loan Repayment"**
  - Apply modifier **"Minerals Loan Repayment"** for 35 days
- **Otherwise, if:**
  - **Target "ferengi alliance":**
    - Has Minerals: Amount: fewer than 100
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 100
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md)
  - Set variable *"ferengiProposedLoanAmount"* = 0
  - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
  - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
- **If the following is true:**
  - **Target "ferengi alliance":**
    - Has Minerals: Amount: at least 250
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 250
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md)
      - Gain Minerals -250
    - Set variable *"ferengiMineralsLoanAmount"* = 250
    - Set variable *"ferengiProposedLoanAmount"* = 0
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Trigger event [STH_ferengi_mechanics.104](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) after 30 days
  - Gain Minerals +250
  - Remove modifier **"Minerals Loan Repayment"**
  - Apply modifier **"Minerals Loan Repayment"** for 35 days
- **Otherwise, if:**
  - **Target "ferengi alliance":**
    - Has Minerals: Amount: fewer than 250
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 250
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md)
  - Set variable *"ferengiProposedLoanAmount"* = 0
  - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
  - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
- **If the following is true:**
  - **Target "ferengi alliance":**
    - Has Minerals: Amount: at least 500
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 500
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md)
      - Large Fixed Minerals Cost: **yes**
    - Set variable *"ferengiMineralsLoanAmount"* = 500
    - Set variable *"ferengiProposedLoanAmount"* = 0
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Trigger event [STH_ferengi_mechanics.104](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) after 30 days
  - Medium Plus Fixed Minerals Reward: **yes**
  - Remove modifier **"Minerals Loan Repayment"**
  - Apply modifier **"Minerals Loan Repayment"** for 35 days
- **Otherwise, if:**
  - **Target "ferengi alliance":**
    - Has Minerals: Amount: fewer than 500
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 500
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md)
  - Set variable *"ferengiProposedLoanAmount"* = 0
  - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
  - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
- **If the following is true:**
  - **Target "ferengi alliance":**
    - Has Minerals: Amount: at least 1000
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 1000
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md)
      - Huge Fixed Minerals Cost: **yes**
    - Set variable *"ferengiMineralsLoanAmount"* = 1000
    - Set variable *"ferengiProposedLoanAmount"* = 0
    - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
    - Remove country flag *"ferengiLoanOfferCandidateMinerals"*
    - Trigger event [STH_ferengi_mechanics.104](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) after 30 days
  - Large Fixed Minerals Reward: **yes**
  - Remove modifier **"Minerals Loan Repayment"**
  - Apply modifier **"Minerals Loan Repayment"** for 35 days
- **Otherwise, if:**
  - **Target "ferengi alliance":**
    - Has Minerals: Amount: fewer than 1000
  - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
  - Set variable *"ferengiProposedLoanAmount"* = 1000
- **Then do:**
  - ***Behind the scenes:***
    - **Target "ferengi alliance":**
      - Trigger event [STH_ferengi_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md)
  - Set variable *"ferengiProposedLoanAmount"* = 0
  - Remove country flag *"ferengiLoanOfferCandidateEnergy"*
  - Remove country flag *"ferengiLoanOfferCandidateMinerals"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [`STH_ferengi_mechanics.104`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md)
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md) (`STH_ferengi_mechanics.105`)
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md) (`STH_ferengi_mechanics.106`)

## Option 2 of 2: Reject the loan.

Button text key: `STH_ferengi_mechanics.103.z`

### Effects

- ***Behind the scenes:***
  - **Target "ferengi alliance":**
    - Trigger event [STH_ferengi_mechanics.107](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.107.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x5)** if
  - **Any one of:**
    - **All of:**
      - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
      - Has Minerals: Amount: at least 1000
    - **All of:**
      - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
      - Has Energy Credits: Amount: at least 1000
- **More likely (x5)** if
  - **Any one of:**
    - **All of:**
      - Country flag *"ferengiLoanOfferCandidateMinerals"* is set
      - Has Minerals: Amount: at least 2000
    - **All of:**
      - Country flag *"ferengiLoanOfferCandidateEnergy"* is set
      - Has Energy Credits: Amount: at least 2000
- **Less likely (x0.5)** if Is at war

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.107.md) (`STH_ferengi_mechanics.107`)

## Triggered By (1)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.102.md) (`STH_ferengi_mechanics.102`) - via option 1 "100", option 2 "250", option 3 "500", option 4 "1000"

## Triggers (4)

Events this event fires:

- [`STH_ferengi_mechanics.104`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md) - from option 1
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md) (`STH_ferengi_mechanics.105`) - from option 1
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md) (`STH_ferengi_mechanics.106`) - from option 1
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.107.md) (`STH_ferengi_mechanics.107`) - from option 2

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md) (`STH_ferengi_mechanics.106`)
- depth 4: [Ferengi Loan Offer](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md) (`STH_ferengi_mechanics.103`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
