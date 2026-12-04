# \[salvager_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.330`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.330](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.330)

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

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Certainly! You give us space to work, and our mechanics can fast-track your local ship repairs in no time.

We'll fix you up with all you need to attach a Salvage Works module onto the starbase adjoining ours. You may need to shift around a bulkhead or two, but once our engineers have a place to set up shop, your ships will be flying right through those repair bays! We can even help out with your construction efforts empire-wide, every once in a while.

So, how about it: does a Salvage Works take your fancy?

**Condition** (this text is used if):

- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 40

## Description variant 2 of 2

Certainly! We extend a special opportunity to our most trusted customers. In short: you give us space to work aboard a starbase here in \[salvager_enclave_system.GetName\], and our mechanics can fast-track your local ship repairs. We can even help out with your starbase and shipyard construction efforts, empire-wide!

If that's of interest to you, we'll be happy to discuss the matter further... once we feel more sure of this working relationship. We hope you understand.

**Condition** (this text is used if):

- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: fewer than 40

## Options (4)

1. Good to know. About your other services...
2. It's a deal!
3. We cannot afford that.
4. Goodbye.

## Option 1 of 4: Good to know. About your other services...

Button text key: `enclave.330.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.305](https://www.stnewhorizons.org/ai/events/enclave.305.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)

## Option 2 of 4: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +10* (key `opinion10`)

### Requires

The option can only be picked if:

- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 40
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1000

### Effects

- Huge Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Target "salvager enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 10`
    - Set country flag *"salvage_works"*
    - *@root = true*
  - Set country flag *"salvager_enclave_bought_salvage_works"*
  - Trigger event [enclave.325](https://www.stnewhorizons.org/ai/events/enclave.325.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`)

### Flags set

`salvage_works`, `salvager_enclave_bought_salvage_works`

## Option 3 of 4: We cannot afford that.

Button text key: `TOOPOOR`

### Shows if

The option is only shown if:

- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 40
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: fewer than 1000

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

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - via option 3 "Tell us about Salvage Works buildings."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`) - via option 3 "Tell us about Salvage Works buildings."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`) - via option 3 "Tell us about Salvage Works buildings."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.341.md) (`enclave.341`) - via option 3 "Tell us about Salvage Works buildings."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.342.md) (`enclave.342`) - via option 3 "Tell us about Salvage Works buildings."

## Triggers (2)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - from option 1, option 3
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`) - from option 2

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.330.md) (`enclave.330`) <- **this event**

## Flags set by this event

`salvage_works`, `salvager_enclave_bought_salvage_works`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
