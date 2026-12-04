# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.2040`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2040](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2040)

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

You want to share your technology? Your trust in us is an honor, dear patron. While our R&D department is committed to keeping us on the bleeding edge of research, we simply cannot mobilize the same amount of resources as you. And any knowledge that you share with us will be used to develop our activities in the most ethical manner!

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

## Options (3)

1. It's a deal!
2. We'd like to discuss another matter.
3. Goodbye.

## Option 1 of 3: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +15* (key `opinion15`)

### Effects

- Large Fixed Energy Reward: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 15`
    - Set country flag *"updating_databanks"* (3600 days)
    - **Copy Techs From:**
      - **Target:** root
  - Trigger event [enclave.225](https://www.stnewhorizons.org/ai/events/enclave.225.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`)

### Flags set

`updating_databanks`

## Option 2 of 3: We'd like to discuss another matter.

Button text key: `enclave.215.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

## Option 3 of 3: Goodbye.

Button text key: `GOODBYE`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set country flag *"mercenary_enclave_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.280.md) (`enclave.280`) - via option 3 "We are inclined to share our technology with you."

## Triggers (2)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 2
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`) - from option 1

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2040.md) (`enclave.2040`) <- **this event**

## Flags set by this event

`updating_databanks`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
