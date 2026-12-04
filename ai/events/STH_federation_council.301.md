# Request for Aid

- **Type:** Event
- **ID:** `STH_federation_council.301`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.301](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Request for Aid (text key `STH_federation_council.301.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:subject_in_need.capital_scope`
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Dear \[Root.GetName\], we come to you in need of aid, we have critical resource shortages and we request your aid to deliver these much-needed supplies to our capital.

We hope you live up to your end of our subject agreement.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Has Special Project: Send Aid Convoy
  - Has Special Project: Send Aid Convoy
  - Has Special Project: Send Aid Convoy
- **For any subject where:**
  - **None of these:**
    - Country type is **Agency**
    - Country type is **Science Ship**
    - Country type is **Great House**
    - Country type is **Shipyard**
  - **Any one of:**
    - **Resource Income Compare:**
      - Resource: Alloys
      - Value: fewer than 0
    - **Resource Income Compare:**
      - Resource: Food
      - Value: fewer than 0
    - **Resource Income Compare:**
      - Resource: Dilithium
      - Value: fewer than 0
    - **Resource Income Compare:**
      - Resource: Minerals
      - Value: fewer than 0
    - **Resource Income Compare:**
      - Resource: Energy Credits
      - Value: fewer than 0

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - **None of these:**
      - Country type is **Agency**
      - Country type is **Science Ship**
      - Country type is **Great House**
      - Country type is **Shipyard**
    - **Any one of:**
      - **Resource Income Compare:**
        - Resource: Alloys
        - Value: fewer than 0
      - **Resource Income Compare:**
        - Resource: Food
        - Value: fewer than 0
      - **Resource Income Compare:**
        - Resource: Dilithium
        - Value: fewer than 0
      - **Resource Income Compare:**
        - Resource: Minerals
        - Value: fewer than 0
      - **Resource Income Compare:**
        - Resource: Energy Credits
        - Value: fewer than 0
  - Remember this as target *"subject_in_need"*
  - Set country flag *"subject_in_need"* (905 days)

## Options (6)

1. Provide 10,000 Alloys.
2. Provide 10,000 Food Products.
3. Provide 5,000 Dilithium Crystals.
4. Provide 10,000 Minerals.
5. Provide 10,000 Energy.
6. Fend for yourselves.

## Option 1 of 6: Provide 10,000 Alloys.

Button text key: `STH_federation_council.301.a`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"subject_in_need"* is set
  - **Resource Income Compare:**
    - Resource: Alloys
    - Value: fewer than 0

### Effects

- Gain Alloys -10000
- **Target "subject in need":**
  - Set country flag *"subject_receiving_alloys"* (902 days)
- Set country flag *"overlord_sending_alloys"* (902 days)
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root

### Flags set

`overlord_sending_alloys`, `subject_receiving_alloys`

## Option 2 of 6: Provide 10,000 Food Products.

Button text key: `STH_federation_council.301.b`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"subject_in_need"* is set
  - **Resource Income Compare:**
    - Resource: Food
    - Value: fewer than 0

### Effects

- Gain Food -10000
- **Target "subject in need":**
  - Set country flag *"subject_receiving_food"* (902 days)
- Set country flag *"overlord_sending_food"* (902 days)
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root

### Flags set

`overlord_sending_food`, `subject_receiving_food`

## Option 3 of 6: Provide 5,000 Dilithium Crystals.

Button text key: `STH_federation_council.301.c`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"subject_in_need"* is set
  - **Resource Income Compare:**
    - Resource: Dilithium
    - Value: fewer than 0

### Effects

- Gain Dilithium -5000
- **Target "subject in need":**
  - Set country flag *"subject_receiving_dilithium"* (902 days)
- Set country flag *"overlord_sending_dilithium"* (902 days)
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root

### Flags set

`overlord_sending_dilithium`, `subject_receiving_dilithium`

## Option 4 of 6: Provide 10,000 Minerals.

Button text key: `STH_federation_council.301.d`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"subject_in_need"* is set
  - **Resource Income Compare:**
    - Resource: Minerals
    - Value: fewer than 0

### Effects

- Gain Minerals -10000
- **Target "subject in need":**
  - Set country flag *"subject_receiving_minerals"* (902 days)
- Set country flag *"overlord_sending_minerals"* (902 days)
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root

### Flags set

`overlord_sending_minerals`, `subject_receiving_minerals`

## Option 5 of 6: Provide 10,000 Energy.

Button text key: `STH_federation_council.301.e`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"subject_in_need"* is set
  - **Resource Income Compare:**
    - Resource: Energy Credits
    - Value: fewer than 0

### Effects

- Gain Energy Credits -25000
- **Target "subject in need":**
  - Set country flag *"subject_receiving_energy"* (902 days)
- Set country flag *"overlord_sending_energy"* (902 days)
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root
- **Enable special project:**
  - Name: Send Aid Convoy
  - Location: Event Target:Subject In Need.Capital Scope
  - Owner: Root

### Flags set

`overlord_sending_energy`, `subject_receiving_energy`

## Option 6 of 6: Fend for yourselves.

Button text key: `STH_federation_council.301.f`

### Effects

- **Target "subject in need":**
  - **Add Trust:**
    - Who: Root
    - `amount = -50`
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "subject in need"
    - -50 Add Loyalty

## Triggered By (1)

Events that fire this event:

- [`STH_federation_council.300`](https://www.stnewhorizons.org/ai/events/STH_federation_council.300.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_council.300`](https://www.stnewhorizons.org/ai/events/STH_federation_council.300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_council.300`](https://www.stnewhorizons.org/ai/events/STH_federation_council.300.md)
- depth 1: [Request for Aid](https://www.stnewhorizons.org/ai/events/STH_federation_council.301.md) (`STH_federation_council.301`) <- **this event**

## Flags set by this event

`overlord_sending_alloys`, `overlord_sending_dilithium`, `overlord_sending_energy`, `overlord_sending_food`, `overlord_sending_minerals`, `subject_in_need`, `subject_receiving_alloys`, `subject_receiving_dilithium`, `subject_receiving_energy`, `subject_receiving_food`, `subject_receiving_minerals`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
