# Criminal Underworld Concerns

- **Type:** Event
- **ID:** `STH_federation_flavour.131`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.131](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.131)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Criminal Underworld Concerns (text key `STH_federation_flavour.131.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Hello, \[accessionStateLeader.GetName\] we have had disturbing reports about the criminal underworld and activity that makes up much of your society, the \[Root.GetName\] has established a community free from violence and crime that plagues your empire.

In order to progress your membership you must rid yourselves of these criminal elements and we will help you.

## Trigger Conditions

The event can only fire if:

- **Not:** Has valid civic: **Criminal Heritage**
- **From:**
  - Has valid civic: **Criminal Heritage**
  - **Not:** Country flag *"situation_federation_membership_criminal"* is set
- **FromFrom:**
  - Has Ufp Membership Situation Stage 2: OR Has Ufp Membership Situation Stage 3:
  - **None of these:**
    - Has Situation Flag: Situation Federation Membership Event Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - **Set Timed Situation Flag:**
    - Flag: Situation Federation Membership Event Cooldown
    - `days = 36`
  - Set Situation Locked: **yes**
- **From:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"accessionStateLeader"*

## Options (3)

1. Support Clean-up Activities.
2. Demand reform.
3. Agree an exception.

## Option 1 of 3: Support Clean-up Activities.

Button text key: `STH_federation_flavour.131.a`

**Tooltip:** *Agree to fund education programs and fund police activities to root out the crime syndicates.* (key `STH_federation_flavour.131.a.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Unity
  - Amount: more than 250

### Effects

- Gain Unity -250
- ***Behind the scenes:***
  - **From:**
    - Trigger event [STH_federation_flavour.132](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.132.md) after 7 days (random delay up to 2 days)
    - Set country flag *"situation_federation_membership_fund_education"*
    - Set country flag *"situation_federation_membership_criminal"*
- **FromFrom:**
  - Set Situation Locked: **no**

### Triggers events

- [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.132.md) (`STH_federation_flavour.132`)

### Flags set

`situation_federation_membership_criminal`, `situation_federation_membership_fund_education`

## Option 2 of 3: Demand reform.

Button text key: `STH_federation_flavour.131.b`

### Effects

- ***Behind the scenes:***
  - **From:**
    - Trigger event [STH_federation_flavour.133](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) after 7 days (random delay up to 2 days)
    - Set country flag *"situation_federation_membership_fund_demand"*
    - Set country flag *"situation_federation_membership_criminal"*
- **FromFrom:**
  - Set Situation Locked: **no**

### Triggers events

- [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) (`STH_federation_flavour.133`)

### Flags set

`situation_federation_membership_criminal`, `situation_federation_membership_fund_demand`

## Option 3 of 3: Agree an exception.

Button text key: `STH_federation_flavour.131.c`

### Effects

- **FromFrom:**
  - Set Situation Locked: **no**
- **From:**
  - Set country flag *"federation_integration_criminal_exception"*
  - Set country flag *"situation_federation_membership_criminal"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - **Random Subject:**
        - **Where:**
          - Country type is **Ufp Member World**
        - Set country flag *"member_world_objection"* (30 days)
      - Trigger event [STH_federation_flavour.136](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.136.md) after 7 days (random delay up to 2 days)

### Triggers events

- [Message from Member World](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.136.md) (`STH_federation_flavour.136`)

### Flags set

`federation_integration_criminal_exception`, `member_world_objection`, `situation_federation_membership_criminal`

## Triggers (3)

Events this event fires:

- [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.132.md) (`STH_federation_flavour.132`) - from option 1
- [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) (`STH_federation_flavour.133`) - from option 2
- [Message from Member World](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.136.md) (`STH_federation_flavour.136`) - from option 3

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`) <- **this event**
- depth 1: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.132.md) (`STH_federation_flavour.132`)
- depth 1: [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) (`STH_federation_flavour.133`)
- depth 1: [Message from Member World](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.136.md) (`STH_federation_flavour.136`)
- depth 2: [Bribe Requested](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.134.md) (`STH_federation_flavour.134`)
- depth 2: [\[temp_target.GetName\] refuse to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.135.md) (`STH_federation_flavour.135`)
- depth 2: [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.137.md) (`STH_federation_flavour.137`)
- depth 3: [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.138.md) (`STH_federation_flavour.138`)
- depth 4: [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.139.md) (`STH_federation_flavour.139`)
- depth 4: [\[temp_target.GetName\] refuses to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.140.md) (`STH_federation_flavour.140`)

## Flags set by this event

`federation_integration_criminal_exception`, `member_world_objection`, `situation_federation_membership_criminal`, `situation_federation_membership_fund_demand`, `situation_federation_membership_fund_education`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
