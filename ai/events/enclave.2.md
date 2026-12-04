# Mercenary Enclave Foundation

- **Type:** Event
- **ID:** `enclave.2`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Mercenary Enclave Foundation (text key `enclave.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_mercenary_enclave` ([image](https://www.stnewhorizons.org/pictures/mercenary_enclave.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

We are debating whether or not to help set up the \[fleet.GetName\] as an independent Mercenary Enclave. The proposal, first put forward by the fleet commanders, would result in us losing control of the fleet. We would also be responsible for providing them with a sizeable investment in Energy Credits and Alloys. In return, they would give us a number of shares in the company. These would come with periodic dividends and special privileges.

They assure us that in times of need, they will always be ready to fight for us. And our money.

## Trigger Conditions

The event can only fire if:

- Is Merc Enclave Founding Allowed: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Event Locked: **yes**

## Options (4)

1. It's a deal!
2. It's a deal!
3. No deal.
4. It's a deal!

## Option 1 of 4: It's a deal!

Button text key: `DEAL`

**Tooltip:** *A Mercenary Enclave is founded.* (key `enclave.2.a.tooltip`)

### Requires

The option can only be picked if:

- Is Merc Enclave Founding Allowed: **yes**
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 2000
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 100

### Effects

- **The owner:**
  - Gain Energy Credits -1500, Alloys -2000, Influence -100
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"tutorial_met_mercenary_enclave"*
  - Trigger event [enclave.21](https://www.stnewhorizons.org/ai/events/enclave.21.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **Blocked** if
  - **The owner:**
    - Has **Fanatic Pacifist** ethic
- **Less likely (x0.1)** if
  - **The owner:**
    - Has **Pacifist** ethic
- **More likely (x5)** if
  - **The owner:**
    - Has **Militarist** ethic
- **More likely (x10)** if
  - **The owner:**
    - Has **Fanatic Militarist** ethic
- **More likely (x5)** if
  - **The owner:**
    - Has authority type **Corporate**

### Triggers events

- [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)

### Flags set

`tutorial_met_mercenary_enclave`

## Option 2 of 4: It's a deal!

Button text key: `DEAL`

**Tooltip:** *A Mercenary Enclave is founded.* (key `enclave.2.a.tooltip`)

### Requires

The option can only be picked if:

- Is Merc Enclave Founding Allowed: **yes**

### Shows if

The option is only shown if:

- **The owner:**
  - Is AI-controlled

### Effects

- **The owner:**
  - Gain Energy Credits -1500, Alloys -2000, Influence -100
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"tutorial_met_mercenary_enclave"*
  - Trigger event [enclave.21](https://www.stnewhorizons.org/ai/events/enclave.21.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **Blocked** if
  - **The owner:**
    - Has **Fanatic Pacifist** ethic
- **Less likely (x0.1)** if
  - **The owner:**
    - Has **Pacifist** ethic
- **More likely (x5)** if
  - **The owner:**
    - Has **Militarist** ethic
- **More likely (x10)** if
  - **The owner:**
    - Has **Fanatic Militarist** ethic
- **More likely (x5)** if
  - **The owner:**
    - Has authority type **Corporate**

### Triggers events

- [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)

### Flags set

`tutorial_met_mercenary_enclave`

## Option 3 of 4: No deal.

Button text key: `NODEAL`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **Blocked** if
  - **The owner:**
    - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic
    - **Not:** Has **Fanatic Pacifist** ethic

## Option 4 of 4: It's a deal!

Button text key: `DEAL`

### Shows if

The option is only shown if:

- **The owner:**
  - Is AI-controlled
  - Country flag *"orion_free_states"* is set

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"tutorial_met_mercenary_enclave"*
  - Trigger event [enclave.21](https://www.stnewhorizons.org/ai/events/enclave.21.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`

### Triggers events

- [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)

### Flags set

`tutorial_met_mercenary_enclave`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set Event Locked: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_establish_mercenary_enclave`

## Triggered By (1)

Events that fire this event:

- [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md) - from option 1, option 2, option 4

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`) <- **this event**

## Flags set by this event

`tutorial_met_mercenary_enclave`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
