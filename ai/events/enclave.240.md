# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.240`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.240](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.240)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** \[mercenary_enclave_country.GetName\] (text key `enclave.205.name`)
- **Triggered only:** No (can fire on its own when its trigger conditions are met)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:mercenary_enclave_system`
- **Based on event:** [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) (inherits its definition)
- **Picture:** `mercenary_enclave_room` ([image](https://www.stnewhorizons.org/pictures/mercenary_enclave_room.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

Yes. These are concerning times for all. Our team of strategic problem solvers has a steadfast moral compass and unwavering dedication to creating a safer galaxy. We took great risks to closely monitor the emergence of new perils and can provide you with actionable intel about...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "mercenary enclave country":**
  - **The species:**
    - Remember this as target *"mercenary_enclave_species"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship size is **Mercenary Starbase**
    - **The star system:**
      - Remember this as target *"mercenary_enclave_system"*
      - **If the following is true:**
        - space_owner exists
      - **Then do:**
        - **Space Owner:**
          - Remember this as target *"mercenary_patron"*
- Run In Ai Mode: **yes**

## Options (16)

1. The Great Khan.
2. The Gray Tempest
3. The Gray Tempest
4. Tactics vs the Borg.
5. Tactics vs the Borg.
6. Tactics vs the Undine.
7. Tactics vs the Undine.
8. Tactics vs Regular.
9. Tactics vs Regular.
10. The Prethoryn Swarm
11. The Prethoryn Swarm
12. The Extradimensional Invaders
13. The Extradimensional Invaders
14. The Contingency AI
15. The Contingency AI
16. We'd like to discuss another matter.

## Option 1 of 16: The Great Khan.

Button text key: `enclave.240.a`

### Shows if

The option is only shown if:

- Has active modifier **Mercenary Tactics: The Khan**
- **For any country where:**
  - Country type is **Awakened Marauders**
  - Has communications with The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.245](https://www.stnewhorizons.org/ai/events/enclave.245.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.245.md) (`enclave.245`)

## Option 2 of 16: The Gray Tempest

Button text key: `enclave.240.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1500

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Mercenary Tactics: The Gray Tempest**
- **For any country where:**
  - Country type is **Gray** OR Country type is **Gray Goo**
  - Has communications with The root scope

### Effects

- Gain Energy Credits -1500
- Apply modifier **"Mercenary Tactics: The Gray Tempest"** for -1 days
- ***Behind the scenes:***
  - Trigger event [enclave.250](https://www.stnewhorizons.org/ai/events/enclave.250.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`)

## Option 3 of 16: The Gray Tempest

Button text key: `enclave.240.b`

### Shows if

The option is only shown if:

- Has active modifier **Mercenary Tactics: The Gray Tempest**
- **For any country where:**
  - Country type is **Gray**
  - Has communications with The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.250](https://www.stnewhorizons.org/ai/events/enclave.250.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`)

## Option 4 of 16: Tactics vs the Borg.

Button text key: `enclave.240.borg`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Tactics Vs Borg**
- **For any country where:**
  - Country type is **Borg Collective**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Tactics Vs Borg"** for -1 days
- ***Behind the scenes:***
  - Trigger event [enclave.255](https://www.stnewhorizons.org/ai/events/enclave.255.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`)

## Option 5 of 16: Tactics vs the Borg.

Button text key: `enclave.240.borg`

### Shows if

The option is only shown if:

- Has active modifier **Tactics Vs Borg**
- **For any country where:**
  - Country type is **Borg Collective**
  - Has communications with The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.255](https://www.stnewhorizons.org/ai/events/enclave.255.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`)

## Option 6 of 16: Tactics vs the Undine.

Button text key: `enclave.240.undine`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Tactics Vs Undine**
- **For any country where:**
  - Country type is **Sth Undine**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Tactics Vs Undine"** for -1 days
- ***Behind the scenes:***
  - Trigger event [enclave.255](https://www.stnewhorizons.org/ai/events/enclave.255.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`)

## Option 7 of 16: Tactics vs the Undine.

Button text key: `enclave.240.undine`

### Shows if

The option is only shown if:

- Has active modifier **Tactics Vs Undine**
- **For any country where:**
  - Country type is **Sth Undine**
  - Has communications with The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.255](https://www.stnewhorizons.org/ai/events/enclave.255.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`)

## Option 8 of 16: Tactics vs Regular.

Button text key: `enclave.240.default`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Tactics Vs Undine**
- **For any country where:**
  - Country type is **Fail text**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Tactics Vs Common"** for -1 days
- ***Behind the scenes:***
  - Trigger event [enclave.255](https://www.stnewhorizons.org/ai/events/enclave.255.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`)

## Option 9 of 16: Tactics vs Regular.

Button text key: `enclave.240.default`

### Shows if

The option is only shown if:

- Has active modifier **Tactics Vs Common**
- **For any country where:**
  - Country type is **Fail text**
  - Has communications with The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.255](https://www.stnewhorizons.org/ai/events/enclave.255.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`)

## Option 10 of 16: The Prethoryn Swarm

Button text key: `enclave.240.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Mercenary Tactics: The Prethoryns**
- **For any country where:**
  - Country type is **Swarm**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Mercenary Tactics: The Prethoryns"** for -1 days
- ***Behind the scenes:***
  - Trigger event [enclave.255](https://www.stnewhorizons.org/ai/events/enclave.255.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`)

## Option 11 of 16: The Prethoryn Swarm

Button text key: `enclave.240.c`

### Shows if

The option is only shown if:

- Has active modifier **Mercenary Tactics: The Prethoryns**
- **For any country where:**
  - Country type is **Swarm**
  - Has communications with The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.255](https://www.stnewhorizons.org/ai/events/enclave.255.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`)

## Option 12 of 16: The Extradimensional Invaders

Button text key: `enclave.240.d`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Mercenary Tactics: Extradimensionals**
- **For any country where:**
  - Country type is **Extradimensional**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Mercenary Tactics: Extradimensionals"** for -1 days
- ***Behind the scenes:***
  - Trigger event [enclave.260](https://www.stnewhorizons.org/ai/events/enclave.260.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`)

## Option 13 of 16: The Extradimensional Invaders

Button text key: `enclave.240.d`

### Shows if

The option is only shown if:

- Has active modifier **Mercenary Tactics: Extradimensionals**
- **For any country where:**
  - Country type is **Extradimensional**
  - Has communications with The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.260](https://www.stnewhorizons.org/ai/events/enclave.260.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`)

## Option 14 of 16: The Contingency AI

Button text key: `enclave.240.e`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Mercenary Tactics: The Contingency**
- **For any country where:**
  - Country type is **Ai Empire**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Mercenary Tactics: The Contingency"** for -1 days
- ***Behind the scenes:***
  - Trigger event [enclave.265](https://www.stnewhorizons.org/ai/events/enclave.265.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`)

## Option 15 of 16: The Contingency AI

Button text key: `enclave.240.e`

### Shows if

The option is only shown if:

- Has active modifier **Mercenary Tactics: The Contingency**
- **For any country where:**
  - Country type is **Ai Empire**
  - Has communications with The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.265](https://www.stnewhorizons.org/ai/events/enclave.265.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`)

## Option 16 of 16: We'd like to discuss another matter.

Button text key: `enclave.215.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set country flag *"mercenary_enclave_diplomacy_engaged"*

## Triggered By (8)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - via option 4 "We are looking for tactical insight into formidable foes."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.211.md) (`enclave.211`) - via option 4 "We are looking for tactical insight into formidable foes."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`) - via option 4 "We are looking for tactical insight into formidable foes."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.245.md) (`enclave.245`) - via option 4 "We are looking for tactical insight into formidable foes."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`) - via option 4 "We are looking for tactical insight into formidable foes."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`) - via option 4 "We are looking for tactical insight into formidable foes."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`) - via option 4 "We are looking for tactical insight into formidable foes."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`) - via option 4 "We are looking for tactical insight into formidable foes."

## Triggers (6)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 16
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.245.md) (`enclave.245`) - from option 1
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`) - from option 2, option 3
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`) - from option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`) - from option 12, option 13
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`) - from option 14, option 15

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.240.md) (`enclave.240`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
