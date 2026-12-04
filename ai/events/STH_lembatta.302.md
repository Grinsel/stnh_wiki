# The Lembatta Accord

- **Type:** Event
- **ID:** `STH_lembatta.302`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.302](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.302)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Lembatta Accord (text key `STH_lembatta.302.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The final Accord opens the Acheron Observatory as a joint research station. Its charter makes the Renao equal custodians of the record and forbids unilateral exploitation of the Veil. Lembatta's greatest discovery will be studied openly, carefully, and in service of preventing another war.

**Condition** (this text is used if):

- Country flag *"lembatta_accord_scientific"* is set

## Description variant 2 of 4

The final Accord recognises the Renao as custodians of their own history and establishes a long-term cultural partnership. The Havenfall memorial will preserve the human cost of the Acheron mission, while supervised exchanges ensure that Lembatta is known for cooperation rather than possession.

**Condition** (this text is used if):

- Country flag *"lembatta_accord_cultural"* is set

## Description variant 3 of 4

The final Accord retains strict control of Veil navigation and reinforces the relay against misuse. The Renao accept the arrangement because the system remains under their supervision, but make clear that Lembatta must never become a launch point for conquest.

**Condition** (this text is used if):

- Country flag *"lembatta_accord_security"* is set

## Description variant 4 of 4

Neither side is ready to make Lembatta a centre of scientific exchange or security policy. The Renao and our government instead renew the provisional stewardship arrangement: limited access, regular review, and a promise that no outside power will decide the Cluster's future without them.

**Condition** (this text is used if):

- Country flag *"lembatta_accord_provisional"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of these:**
    - Country flag *"lembatta_accord_scientific"* is set
    - Country flag *"lembatta_accord_cultural"* is set
    - Country flag *"lembatta_accord_security"* is set
    - Country flag *"lembatta_accord_provisional"* is set
- **Then do:**
  - Set country flag *"lembatta_accord_provisional"*

## Options (5)

1. Open the joint Acheron Observatory.
2. Welcome Liralan Sera as the Federation liaison.
3. Ratify the cultural partnership.
4. Activate the supervised security relay.
5. Renew the provisional Accord.

## Option 1 of 5: Open the joint Acheron Observatory.

Button text key: `STH_lembatta.302.scientific`

### Shows if

The option is only shown if:

- Country flag *"lembatta_accord_scientific"* is set

### Effects

- Set country flag *"lembatta_accord_complete"*
- Set country flag *"lembatta_accord_scientific_complete"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Lembatta Outer Buoy
  - Add deposit: **Joint Acheron Observatory**
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.164](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) after 1 days

### Triggers events

- [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

### Flags set

`lembatta_accord_complete`, `lembatta_accord_scientific_complete`

## Option 2 of 5: Welcome Liralan Sera as the Federation liaison.

Button text key: `STH_lembatta.302.cultural_ufp`

### Shows if

The option is only shown if:

- Country flag *"lembatta_accord_cultural"* is set
- Country flag *"united_federation_of_planets"* is set

### Effects

- Set country flag *"lembatta_accord_complete"*
- Set country flag *"lembatta_accord_cultural_complete"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Lembatta Quarantine World
  - Add deposit: **Havenfall Memorial Array**
- **If the following is true:**
  - **Not:** Country flag *"lembatta_renao_liaison_recruited"* is set
- **Then do:**
  - Set country flag *"lembatta_renao_liaison_recruited"*
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:Lembatta Renao Species
    - Name: Liralan Sera
    - Gender: Female
    - +38 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Diplomat
      - Trait: Intellectual
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"lembatta_renao_liaison"*
- **Target "lembatta renao country":**
  - **Add Trust:**
    - Who: Root
    - `amount = 20`
- **Add Trust:**
  - Who: Event Target:Lembatta Renao Country
  - `amount = 20`
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.164](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) after 1 days

### Triggers events

- [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

### Flags set

`lembatta_accord_complete`, `lembatta_accord_cultural_complete`, `lembatta_renao_liaison`, `lembatta_renao_liaison_recruited`

## Option 3 of 5: Ratify the cultural partnership.

Button text key: `STH_lembatta.302.cultural`

### Shows if

The option is only shown if:

- Country flag *"lembatta_accord_cultural"* is set
- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- Set country flag *"lembatta_accord_complete"*
- Set country flag *"lembatta_accord_cultural_complete"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Lembatta Quarantine World
  - Add deposit: **Havenfall Memorial Array**
- **Target "lembatta renao country":**
  - **Add Trust:**
    - Who: Root
    - `amount = 20`
- **Add Trust:**
  - Who: Event Target:Lembatta Renao Country
  - `amount = 20`
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.164](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) after 1 days

### Triggers events

- [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

### Flags set

`lembatta_accord_complete`, `lembatta_accord_cultural_complete`

## Option 4 of 5: Activate the supervised security relay.

Button text key: `STH_lembatta.302.security`

### Shows if

The option is only shown if:

- Country flag *"lembatta_accord_security"* is set

### Effects

- Set country flag *"lembatta_accord_complete"*
- Set country flag *"lembatta_accord_security_complete"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Lembatta Veil Relay
  - Add deposit: **Supervised Security Relay**
- **Target "lembatta renao country":**
  - **Add Trust:**
    - Who: Root
    - `amount = 5`
- **Add Trust:**
  - Who: Event Target:Lembatta Renao Country
  - `amount = 5`
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.164](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) after 1 days

### Triggers events

- [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

### Flags set

`lembatta_accord_complete`, `lembatta_accord_security_complete`

## Option 5 of 5: Renew the provisional Accord.

Button text key: `STH_lembatta.302.provisional`

### Shows if

The option is only shown if:

- Country flag *"lembatta_accord_provisional"* is set

### Effects

- Set country flag *"lembatta_accord_complete"*
- Set country flag *"lembatta_accord_provisional_complete"*
- Small Scaling Unity Reward: **yes**
- **Target "lembatta renao country":**
  - **Add Trust:**
    - Who: Root
    - `amount = 10`
- **Add Trust:**
  - Who: Event Target:Lembatta Renao Country
  - `amount = 10`
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.164](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) after 1 days

### Triggers events

- [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

### Flags set

`lembatta_accord_complete`, `lembatta_accord_provisional_complete`

## Triggered By (1)

Events that fire this event:

- [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`) - via option 1 "Form a joint scientific stewardship charter.", option 2 "Establish a cultural and humanitarian partnership.", option 3 "Establish a tightly supervised security charter.", option 4 "Continue the provisional stewardship arrangement."

## Triggers (1)

Events this event fires:

- [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`)
- depth 1: [The Judgment of Lembatta](https://www.stnewhorizons.org/ai/events/STH_lembatta.200.md) (`STH_lembatta.200`)
- depth 2: [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md)
- depth 2: [The Renao Emerge](https://www.stnewhorizons.org/ai/events/STH_lembatta.210.md) (`STH_lembatta.210`)
- depth 2: [A Cautious Opening](https://www.stnewhorizons.org/ai/events/STH_lembatta.220.md) (`STH_lembatta.220`)
- depth 2: [War in the Red Lanes](https://www.stnewhorizons.org/ai/events/STH_lembatta.230.md) (`STH_lembatta.230`)
- depth 2: [Resistance on Onferin](https://www.stnewhorizons.org/ai/events/STH_lembatta.240.md) (`STH_lembatta.240`)
- depth 2: [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`)
- depth 3: [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`)
- depth 4: [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`) <- **this event**
- depth 5: [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

## Flags set by this event

`lembatta_accord_complete`, `lembatta_accord_cultural_complete`, `lembatta_accord_provisional`, `lembatta_accord_provisional_complete`, `lembatta_accord_scientific_complete`, `lembatta_accord_security_complete`, `lembatta_renao_liaison`, `lembatta_renao_liaison_recruited`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
