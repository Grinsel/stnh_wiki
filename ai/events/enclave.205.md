# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.205`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.205](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** \[mercenary_enclave_country.GetName\] (text key `enclave.205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:mercenary_enclave_system`
- **Picture:** `mercenary_enclave_room` ([image](https://www.stnewhorizons.org/pictures/mercenary_enclave_room.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Welcome! \[mercenary_enclave_country.GetName\] offers state of the art security services to our customers. We have civil contracts across multiple worlds, ranging from personal security details to training drills for enforcers.

But for our high profile clients, we aim to provide the best of the best. Fleets, armies, military advisors... A range of peacekeeping options is available. For a modest fee of course.

**Condition** (this text is used if):

- **None of these:**
  - Is Hostile: Event Target:Mercenary Enclave Country
  - Is homicidal

## Description variant 2 of 3

Ah, the warmonger returns.

Have you finally come to your senses and seen the futility of these pointless actions of yours? For a small sum, a mere token of your goodwill, we at the \[mercenary_enclave_country.GetName\] are willing to put these disagreements aside. Together, let us look forward to a profitable future.

**Condition** (this text is used if):

- Is Hostile: Event Target:Mercenary Enclave Country
- Is not homicidal

## Description variant 3 of 3

We have no services for you. Get out.

**Condition** (this text is used if):

- Is homicidal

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

## Options (10)

1. We wish to rent a fleet.
2. We wish to manage our rented fleet.
3. We are interested in setting up Mercenary Garrisons.
4. We are looking for tactical insight into formidable foes.
5. We wish to hire ground troops.
6. What logistical solutions can you offer?
7. As your Patron, we want to review our options.
8. Goodbye.
9. So be it.
10. ...

## Option 1 of 10: We wish to rent a fleet.

Button text key: `enclave.205.a`

### Requires

The option can only be picked if:

- **Target "mercenary enclave country":**
  - **None of the following:**
    - **For any owned fleet where:**
      - Ship class is **Military Ship**
      - Is Leased: **yes**
      - **The owner:**
        - Is the same as Target "mercenary enclave country"
- **Target "mercenary enclave country":**
  - **For any owned fleet where:**
    - Ship class is **Military Ship**
    - **None of the following:**
      - **Any Controlled Ship:**
        - Is Damaged: **yes**
    - Fleet power: at least 500

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Mercenary Enclave Country
  - Is homicidal
- **Target "mercenary enclave country":**
  - **Not:** Country flag *"fleet_commandeered"* is set
  - **None of the following:**
    - **For any owned fleet where:**
      - Ship class is **Military Ship**
      - Is Leased: **yes**
      - **The controller:**
        - Is the same as The root scope

### Effects

- **Ai Trade Facility:**
  - *Take control of the mercenary fleet of this enclave for 10 years.*
  - Offer Hire Mercenary Fleet: **yes**
  - Offer Prolong Fleet Contract: **yes**
  - ***Behind the scenes:***
    - Trigger event [enclave.210](https://www.stnewhorizons.org/ai/events/enclave.210.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.210.md) (`enclave.210`)

## Option 2 of 10: We wish to manage our rented fleet.

Button text key: `enclave.205.b`

**Tooltip:** *Cancel or prolong your mercenary fleet contract.* (key `mercenary_tt_managefleet`)

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Mercenary Enclave Country
  - Is homicidal
- **Any Controlled Fleet:**
  - Ship class is **Military Ship**
  - Is Leased: **yes**
  - **The owner:**
    - Is the same as Target "mercenary enclave country"
  - **The controller:**
    - Is the same as The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.215](https://www.stnewhorizons.org/ai/events/enclave.215.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.215.md) (`enclave.215`)

## Option 3 of 10: We are interested in setting up Mercenary Garrisons.

Button text key: `enclave.205.c`

**Tooltip:** *Purchase a high upkeep starbase building.* (key `mercenary_tt_garrison`)

### Requires

The option can only be picked if:

- **Target "mercenary enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 40

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Mercenary Enclave Country
  - Is homicidal
- **Not:** Country flag *"mercenary_enclave_bought_mercenary_garrison"* is set
- **Target "mercenary enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 30

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.220](https://www.stnewhorizons.org/ai/events/enclave.220.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.220.md) (`enclave.220`)

## Option 4 of 10: We are looking for tactical insight into formidable foes.

Button text key: `enclave.205.e`

**Tooltip:** *Get information about the current Crisis and how to fight it.* (key `mercenary_tt_tactical`)

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Mercenary Enclave Country
  - Is homicidal
- **Any one of:**
  - **For any country where:**
    - Country type is **Awakened Marauders**
    - Has communications with The root scope
  - **For any country where:**
    - Country type is **Gray** OR Country type is **Gray Goo**
    - Has communications with The root scope
  - **For any country where:**
    - Country type is **Swarm**
    - Has communications with The root scope
  - **For any country where:**
    - Country type is **Extradimensional**
    - Has communications with The root scope
  - **For any country where:**
    - Country type is **Ai Empire**
    - Has communications with The root scope
- **Target "mercenary enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 50

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.240](https://www.stnewhorizons.org/ai/events/enclave.240.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.240.md) (`enclave.240`)

## Option 5 of 10: We wish to hire ground troops.

Button text key: `enclave.205.f`

**Tooltip:** *Hire armies for ground invasions.* (key `mercenary_tt_hirearmies`)

### Requires

The option can only be picked if:

- **Target "mercenary enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 20

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Mercenary Enclave Country
  - Is homicidal

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.270](https://www.stnewhorizons.org/ai/events/enclave.270.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.270.md) (`enclave.270`)

## Option 6 of 10: What logistical solutions can you offer?

Button text key: `enclave.205.g`

**Tooltip:** *Let the mercenaries assist with your supply lines and increase your Naval Capacity.* (key `mercenary_tt_logistic`)

### Requires

The option can only be picked if:

- **Not:** Has active modifier **Logistic Support Solutions**
- **Target "mercenary enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 30

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Mercenary Enclave Country
  - Is homicidal
- **Target "mercenary enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 20

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.2030](https://www.stnewhorizons.org/ai/events/enclave.2030.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2030.md) (`enclave.2030`)

## Option 7 of 10: As your Patron, we want to review our options.

Button text key: `enclave.205.h`

**Tooltip:** *The Patron of an enclave can help them develop or requisition a fleet that is already hired.* (key `mercenary_tt_patron`)

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Mercenary Enclave Country
  - Is homicidal
- Target "mercenary patron" exists
- **Target "mercenary patron":**
  - Is the same empire as The root scope

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.280](https://www.stnewhorizons.org/ai/events/enclave.280.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.280.md) (`enclave.280`)

## Option 8 of 10: Goodbye.

Button text key: `GOODBYE`

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Mercenary Enclave Country
  - Is homicidal

## Option 9 of 10: So be it.

Button text key: `enclave.205.i`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 2500

### Shows if

The option is only shown if:

- Is Hostile: Event Target:Mercenary Enclave Country
- **Not:** Is homicidal

### Effects

- Massive Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Set Faction Hostility:**
      - **Target:** root
      - Set Neutral: **yes**
    - **Every Controlled Fleet:**
      - **Where:**
        - Is In Combat: **yes**
        - **The star system:**
          - Is the same as Target "mercenary enclave system"
      - Clear Fleet Actions: This
      - **Queue Actions:**
        - **Repeat:**
          - +1 Max Iterations
          - **Find Closest Planet:**
            - **Found Planet:**
              - Orbit Planet: This
  - **Every Controlled Fleet:**
    - **Where:**
      - Is In Combat: **yes**
      - **The star system:**
        - Is the same as Target "mercenary enclave system"
    - Clear Fleet Actions: This
    - **Queue Actions:**
      - **Repeat:**
        - +1 Max Iterations
        - **Find Closest Planet:**
          - **Found Planet:**
            - Orbit Planet: This

## Option 10 of 10: ...

Button text key: `DOTDOTDOT`

### Shows if

The option is only shown if:

- Is Hostile: Event Target:Mercenary Enclave Country OR Is homicidal

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set country flag *"mercenary_enclave_diplomacy_engaged"*

## Triggered By (14)

Events that fire this event:

- [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md) - via its own effects (not a specific option)
- [`enclave.200`](https://www.stnewhorizons.org/ai/events/enclave.200.md) - via its own effects (not a specific option)
- [`enclave.204`](https://www.stnewhorizons.org/ai/events/enclave.204.md) - via its own effects (not a specific option)
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.210.md) (`enclave.210`) - via option 1 "We'd like to discuss another matter."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.215.md) (`enclave.215`) - via option 1 "We wish to extend our contract.", option 2 "We wish to terminate our contract.", option 3 "We'd like to discuss another matter."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.220.md) (`enclave.220`) - via option 2 "We cannot afford that.", option 3 "We'd like to discuss another matter."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.235.md) (`enclave.235`) - via option 6 "We'd like to discuss another matter."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.240.md) (`enclave.240`) - via option 16 "We'd like to discuss another matter."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.270.md) (`enclave.270`) - via option 1 "A small contingent of mercenaries.", option 2 "A small force of elite mechanized mercenaries.", option 3 "A sizeable troop of mercenaries.", option 4 "A strike group of elite mechanized mercenaries.", option 5 "A large platoon of mercenaries.", option 6 "We'd like to discuss another matter."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.280.md) (`enclave.280`) - via option 4 "We'd like to discuss another matter."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`) - via option 7 "We'd like to discuss another matter."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2030.md) (`enclave.2030`) - via option 6 "We'd like to discuss another matter."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2040.md) (`enclave.2040`) - via option 2 "We'd like to discuss another matter."
- [Fleet Contract Ended](https://www.stnewhorizons.org/ai/events/enclave.2060.md) (`enclave.2060`) - via option 2 "Yes, open communications."

## Triggers (7)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.210.md) (`enclave.210`) - from option 1
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.215.md) (`enclave.215`) - from option 2
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.220.md) (`enclave.220`) - from option 3
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.240.md) (`enclave.240`) - from option 4
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.270.md) (`enclave.270`) - from option 5
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.280.md) (`enclave.280`) - from option 7
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2030.md) (`enclave.2030`) - from option 6

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) <- **this event**

## Flags set by this event

`mercenary_enclave_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
