# \[salvager_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.340`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.340](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.340)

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

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

A most solemn calling. It pains us more deeply than you can know to hear of ships stricken in battle, but life is harsh out here in the vacuum, and needs must.

... Please, forgive my reverie. Absolutely, that is a service we can provide.

If you would be so kind as to grants us salvage rights and furnish us with co-ordinates for these debris fields, we shall compensate you in due course.

**Condition** (this text is used if):

- Country flag *"salvage_commission_available"* is set

## Description variant 2 of 3

Ah yes, battle: that most sorrowful cause of salvage...

You'll have to forgive me, \[root.GetRulerTitle\]; barbaric destruction brings us no joy. However, we understand that needs must. We can indeed handle salvage under commission, if your ships are unwilling or unable to sift through the debris.

Come to us when need arises, and grant us the rights of salvage. We will then undertake to compensate you for whatever materials and knowledge we find out there.

**Condition** (this text is used if):

- **Not:** Country flag *"salvage_commission_available"* is set

## Description variant 3 of 3

Alas for that most sorrowful cause of salvage: battle.

You'll have to forgive me, \[root.GetRulerTitle\]; we have our reasons for mourning such willful destruction. However, for our regular customers we can indeed handle salvage under commission.

Return to us later, and when the need arises. We will undertake to deal with debris fields you have claim to, and shall compensate you for whatever materials and engineering knowledge we find out there.

**Condition** (this text is used if):

- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: fewer than 20

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"salvager_enclave_salvage_commission_active"* is set
  - **Target "salvager enclave country":**
    - **Trust:**
      - Who: Root
      - Value: at least 20
  - **Count Available Debris:**
    - Count: more than 0
- **Then do:**
  - Set country flag *"salvage_commission_available"*

## Options (4)

1. Good to know. About your other services...
2. It's a deal!
3. We cannot afford that.
4. Goodbye.

## Option 1 of 4: Good to know. About your other services...

Button text key: `enclave.340.a`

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
- **Not:** Country flag *"salvager_enclave_salvage_commission_active"* is set
- Country flag *"salvage_commission_available"* is set

### Effects

- Large Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - **Count Available Debris:**
      - Count: fewer than 1
  - **Then do:**
    - Trigger event [enclave.342](https://www.stnewhorizons.org/ai/events/enclave.342.md)
  - **Otherwise:**
    - **Target "salvager enclave country":**
      - **Add Trust:**
        - Who: Root
        - `amount = 5`
    - Set country flag *"salvager_enclave_salvage_commission_active"* (90 days)
    - Set country flag *"salvager_enclave_bought_salvage_commission"*
    - **Repeat while:**
      - `count = 3`
      - **Random Available Debris:**
        - **Weights:**
          - `base = 1`
          - **Modifier:**
            - `add = 5`
            - **The star system:**
              - The owner exists
              - **The owner:**
                - Has Closed Borders: Root
          - **Modifier:**
            - `add = 5`
            - **The star system:**
              - **Distance:**
                - Source: Event Target:Salvager Enclave System
                - +1 Min Jumps
                - +5 Max Jumps
        - **Pass Debris Ownership:**
          - Owner: Event Target:Salvager Enclave Country
      - Set variable *"salvage_commission_debris_taken"* = 1
    - Trigger event [enclave.341](https://www.stnewhorizons.org/ai/events/enclave.341.md)
    - Trigger event [enclave.365](https://www.stnewhorizons.org/ai/events/enclave.365.md) after 60 days (random delay up to 30 days)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.341.md) (`enclave.341`)
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.342.md) (`enclave.342`)
- [Commissioned Salvage](https://www.stnewhorizons.org/ai/events/enclave.365.md) (`enclave.365`)

### Flags set

`salvager_enclave_bought_salvage_commission`, `salvager_enclave_salvage_commission_active`

## Option 3 of 4: We cannot afford that.

Button text key: `TOOPOOR`

### Shows if

The option is only shown if:

- Country flag *"salvage_commission_available"* is set
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: fewer than 400

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.305](https://www.stnewhorizons.org/ai/events/enclave.305.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)

## Option 4 of 4: Goodbye.

Button text key: `GOODBYE`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"salvage_commission_available"*

## Triggered By (6)

Events that fire this event:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - via option 4 "We'd like you to salvage some debris."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`) - via option 4 "We'd like you to salvage some debris."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`) - via option 4 "We'd like you to salvage some debris."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.341.md) (`enclave.341`) - via option 4 "We'd like you to salvage some debris."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.342.md) (`enclave.342`) - via option 4 "We'd like you to salvage some debris."
- [Commissioned Salvage](https://www.stnewhorizons.org/ai/events/enclave.365.md) (`enclave.365`) - via option 4 "Hail them! We have more debris they could handle."

## Triggers (4)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - from option 1, option 3
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.341.md) (`enclave.341`) - from option 2
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.342.md) (`enclave.342`) - from option 2
- [Commissioned Salvage](https://www.stnewhorizons.org/ai/events/enclave.365.md) (`enclave.365`) - from option 2

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`) <- **this event**

## Flags set by this event

`salvage_commission_available`, `salvager_enclave_bought_salvage_commission`, `salvager_enclave_salvage_commission_active`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
