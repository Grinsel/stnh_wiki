# Gender Policy Concerns

- **Type:** Event
- **ID:** `STH_federation_flavour.120`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.120](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Gender Policy Concerns (text key `STH_federation_flavour.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Good day \[accessionStateLeader.GetName\], our Integration negotiation teams have informed us of some concerning policies regarding your treatment of males within your society.

The Federation insists on equal rights of all individuals and this remains a key cornerstone of our society.

**Condition** (this text is used if):

- **The source:**
  - Misandrist: **yes**

## Description variant 2 of 2

Hello \[accessionStateLeader.GetName\], our Integration negotiation teams have informed us of some concerning policies regarding your treatment of females within your society.

The Federation insists on equal rights of all individuals, which remains a key cornerstone of our society.

**Condition** (this text is used if):

- **The source:**
  - Misogynist: **yes**

## Trigger Conditions

The event can only fire if:

- Misandrist: **no**
- Misogynist: **no**
- **The source:**
  - **None of these:**
    - Country flag *"federation_integration_gender_exception"* is set
    - Country flag *"federation_integration_gender_agree"* is set
  - **Any one of:**
    - **All of:**
      - Misandrist: **yes**
      - **Not:** Country flag *"misandry_policy_accepted"* is set
    - **All of:**
      - Misogynist: **yes**
      - **Not:** Country flag *"misogyny_policy_accepted"* is set
- **The source's source:**
  - Has Ufp Membership Situation Stage 2: **yes**
  - **Not:** Has Situation Flag: Situation Federation Membership Event Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - **Set Timed Situation Flag:**
    - Flag: Situation Federation Membership Event Cooldown
    - `days = 36`
- **The source's source:**
  - Set Situation Locked: **yes**
- **From:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"accessionStateLeader"*

## Options (2)

1. Negotiate a change of policy.
2. Make an exception.

## Option 1 of 2: Negotiate a change of policy.

Button text key: `STH_federation_flavour.120.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_federation_flavour.121](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.121.md) after 7 days (random delay up to 2 days)

### Triggers events

- [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.121.md) (`STH_federation_flavour.121`)

## Option 2 of 2: Make an exception.

Button text key: `STH_federation_flavour.120.b`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Unity
  - Amount: more than 250

### Effects

- Gain Unity -250
- Apply modifier **"Bad spirits across UFP Member Worlds"** for 360 days
- **The source's source:**
  - Set Situation Locked: **no**
- **The source:**
  - Set country flag *"federation_integration_gender_exception"*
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

`federation_integration_gender_exception`, `STH_federation_flavour_120`

## Triggers (3)

Events this event fires:

- [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.121.md) (`STH_federation_flavour.121`) - from option 1
- [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.124.md) (`STH_federation_flavour.124`) - from option 2
- [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.125.md) (`STH_federation_flavour.125`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`) <- **this event**
- depth 1: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.121.md) (`STH_federation_flavour.121`)
- depth 1: [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.124.md) (`STH_federation_flavour.124`)
- depth 1: [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.125.md) (`STH_federation_flavour.125`)
- depth 2: [Gender Policy Reformed](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.122.md) (`STH_federation_flavour.122`)
- depth 2: [Gender Policy Rejected](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.123.md) (`STH_federation_flavour.123`)

## Flags set by this event

`federation_integration_gender_exception`, `STH_federation_flavour_120`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
