# Spiralling Deficits

- **Type:** Event
- **ID:** `deficit.125`
- **Listed in:** [Events > deficit](https://www.stnewhorizons.org/ai/events/groups/deficit.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.125](https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.125)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `deficit` (faction: generic, category: misc, 13 events)
- **Title:** Spiralling Deficits (text key `deficit.125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_deficit` ([image](https://www.stnewhorizons.org/pictures/bankruptcy.webp))
- **Source file:** `situation_deficit_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our empire's mineral shortages have become increasingly severe in recent months. \[Owner.GetFinancialAdvisorAgencyCap\] has progressed from concerned to irate at the current forecasts, which suggest that we will soon run out of resources to pay off our debts. They predict that drastic cutbacks will be necessary in a matter of months unless significant action is taken.

**Condition** (this text is used if):

- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

Our empire's mineral shortages have become increasingly severe in recent months. Our resource allocation drones are stretched to the limit, and are unable to guarantee against a breakdown of our logistics systems. They forecast that drastic cutbacks will be necessary in a matter of months unless significant action is taken.

**Condition** (this text is used if):

- **The owner:**
  - Is a Gestalt Consciousness

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Ordered Pop Faction:**
    - **Where:**
      - Is Owner Ethic Pop Faction: **yes**
      - **Not:** Has active modifier **Loan Taken**
    - Order By: Trigger:Pop Amount
    - +0 Position
    - Remember this as target *"ruler_pop_faction"*
  - **Ordered Owned Planet:**
    - **Where:**
      - Is not the capital
    - Order By: Trigger:Pop Amount
    - +0 Position
    - Remember this as target *"looted_planet"*
  - **If the following is true:**
    - **Not:** Target "looted planet" exists
  - **Then do:**
    - **The capital planet:**
      - Remember this as target *"looted_planet"*

## Options (3)

1. We can borrow from our supporters.
2. Reallocate resources from \[looted_planet.GetName\].
3. Everything is going according to plan.

## Option 1 of 3: We can borrow from our supporters.

Button text key: `deficit.100.A`

### Shows if

The option is only shown if:

- Target "ruler pop faction" exists

### Effects

- **The owner:**
  - Tiny Fixed Minerals Reward: **yes**
  - **Target "ruler pop faction":**
    - Apply modifier **"Loan Taken"** for 10 years

## Option 2 of 3: Reallocate resources from \[looted_planet.GetName\].

Button text key: `deficit.100.B`

### Effects

- **The owner:**
  - Small Fixed Minerals Reward: **yes**
  - **Target "looted planet":**
    - +50 Add Planet Devastation

## Option 3 of 3: Everything is going according to plan.

Button text key: `deficit.100.C`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
