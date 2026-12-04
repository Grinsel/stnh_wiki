# \[salvager_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.335`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.335](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.335)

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

Of course! Our mechanics have been hard at work devising ambitious new work plans, and it would be our pleasure to extend to you a limited-time frenzy of productivity.

We'll put that Salvage Works of yours into high gear, reclaiming and repurposing parts for projects on all your starbases. We even have a few tricks up our sleeves to help you produce ships, in case that should be useful!

Bear in mind that work like this takes its toll; we shan't manage this often.

## Options (4)

1. Good to know. About your other services...
2. It's a deal!
3. We cannot afford that.
4. Goodbye.

## Option 1 of 4: Good to know. About your other services...

Button text key: `enclave.335.a`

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
    - Value: at least 50
- **Not:** Country flag *"salvager_overdrive"* is set
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 800
- **Resource Stockpile Compare:**
  - Resource: Volatile Motes
  - Value: at least 20

### Effects

- Huge Fixed Energy Cost: **yes**
- Gain Volatile Motes -20
- Apply modifier **"Salvager Overdrive"** for 720 days
- ***Behind the scenes:***
  - **Target "salvager enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 5`
  - Set country flag *"salvager_overdrive"* (1440 days)
  - **Set Saved Date:**
    - Key: Salvager Overdrive Timer
    - +1440 Days From Present
    - +1440 Expires
  - Set country flag *"salvager_enclave_bought_salvager_overdrive"*
  - Trigger event [enclave.325](https://www.stnewhorizons.org/ai/events/enclave.325.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`)

### Flags set

`salvager_enclave_bought_salvager_overdrive`, `salvager_overdrive`

## Option 3 of 4: We cannot afford that.

Button text key: `TOOPOOR`

### Shows if

The option is only shown if:

- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 50
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: fewer than 800
- **Resource Stockpile Compare:**
  - Resource: Volatile Motes
  - Value: fewer than 20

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

## Triggers (2)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - from option 1, option 3
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`) - from option 2

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.335.md) (`enclave.335`) <- **this event**

## Flags set by this event

`salvager_enclave_bought_salvager_overdrive`, `salvager_overdrive`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
