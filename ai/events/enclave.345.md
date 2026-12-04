# \[salvager_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.345`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.345](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.345)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** \[salvager_enclave_country.GetName\] (text key `enclave.305.name`)
- **Triggered only:** No (can fire on its own when its trigger conditions are met)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:salvager_enclave_system`
- **Based on event:** [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) (inherits its definition)
- **Picture:** `salvagers_room` ([image](https://www.stnewhorizons.org/pictures/salvagers_room.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

It would be our pleasure! Idle \[salvager_enclave_country.species.GetHandNamePlural\] make curious minds, and that counts double for us! We are most happy to lend aid and share handy tips with our regular customers - so long as our modest expenses are covered.

We would also appreciate any donation you can make to help shore up our humble starbase! Old hulls can be repurposed many times over, but sometimes there's just no beating the reliability of a freshly-smelted bulkhead.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Mid Game Years Passed: fewer than 0
- **Then do:**
  - Set variable *"salvager_insight_cost_mult"* = 1.25
- **Otherwise, if:**
  - End Game Years Passed: fewer than 0
- **Then do:**
  - Set variable *"salvager_insight_cost_mult"* = 1
- **Otherwise:**
  - Set variable *"salvager_insight_cost_mult"* = 0.75
- **If the following is true:**
  - **Any one of:**
    - **All of:**
      - Mid Game Years Passed: fewer than 0
      - Pops on planet: more than 15000
    - **All of:**
      - End Game Years Passed: fewer than 0
      - Pops on planet: more than 20000
    - **All of:**
      - End Game Years Passed: at least 0
      - Pops on planet: more than 28000
- **Then do:**
  - Set variable *"salvager_insight_pop_cost_var"* = 200
- **Otherwise:**
  - **Export Trigger Value To Variable:**
    - Trigger: Pop Amount
    - Variable: Salvager Insight Pop Value Var
  - **Multiply Variable:**
    - Which: Salvager Insight Pop Value Var
    - Value: Salvager Insight Cost Mult
  - **Round Variable To Closest:**
    - Which: Salvager Insight Pop Value Var
    - `value = 10`
  - Set variable *"salvager_insight_pop_cost_var"* = salvager_insight_pop_value_var

## Options (4)

1. Good to know. About your other services...
2. It's a deal!
3. We cannot afford that.
4. Goodbye.

## Option 1 of 4: Good to know. About your other services...

Button text key: `enclave.345.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.305](https://www.stnewhorizons.org/ai/events/enclave.305.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)

## Option 2 of 4: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +5* (key `opinion5`)

### Requires

The option can only be picked if:

- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 20
- **Not:** Has active modifier **Salvager Insight**
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least -15
  - Mult: Salvager Insight Pop Cost Var
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: at least -150
  - `mult = -1`

### Effects

- Gain Energy Credits -15, Mult salvager_insight_pop_cost_var
- Gain Alloys -150
- Apply modifier **"Salvager Insight"** for 5 years
- ***Behind the scenes:***
  - **Target "salvager enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 5`
  - Set country flag *"salvager_enclave_bought_salvager_insight"*
  - Trigger event [enclave.325](https://www.stnewhorizons.org/ai/events/enclave.325.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`)

### Flags set

`salvager_enclave_bought_salvager_insight`

## Option 3 of 4: We cannot afford that.

Button text key: `TOOPOOR`

### Shows if

The option is only shown if:

- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 20
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: fewer than -15
  - Mult: Salvager Insight Pop Cost Var
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: fewer than -150
  - `mult = -1`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.305](https://www.stnewhorizons.org/ai/events/enclave.305.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)

## Option 4 of 4: Goodbye.

Button text key: `GOODBYE`

## After Effects

Executed after the player has picked an option (whichever it is):

- Set country flag *"salvager_enclave_diplomacy_engaged"*

## Triggered By (5)

Events that fire this event:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - via option 5 "Can you help us with engineering research?"
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`) - via option 5 "Can you help us with engineering research?"
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`) - via option 5 "Can you help us with engineering research?"
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.341.md) (`enclave.341`) - via option 5 "Can you help us with engineering research?"
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.342.md) (`enclave.342`) - via option 5 "Can you help us with engineering research?"

## Triggers (2)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - from option 1, option 3
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`) - from option 2

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.345.md) (`enclave.345`) <- **this event**

## Flags set by this event

`salvager_enclave_bought_salvager_insight`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
