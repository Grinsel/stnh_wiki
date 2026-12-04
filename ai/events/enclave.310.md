# \[salvager_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.310`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.310](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.310)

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

Splendid! It would be our pleasure to take that off your hands.

According to our scanners, you have the following fleets within range. You'll find our estimates attached; the choice is now yours!

We can have our ships appraised and scrapped if we bring them to the Salvagers' starbase in the \[salvager_enclave_system.GetName\] system.

**Condition** (this text is used if):

- Country flag *"has_scrappable_fleet"* is set
- **Not:** Country flag *"has_organic_scrappable_fleet"* is set

## Description variant 2 of 3

Splendid! It would be our pleasure to... By the stars, what is that?! You call that a vessel? I mean, I can see how it... Wow, it's a mean-looking thing. Please, don't do anything hasty! We can take living 'ships' off your hands too, but I'm afraid we must charge a clean-up penalty.

According to our scanners, you have the following fleets within range. You'll find our estimates attached; the choice is now yours!

We can have our ships appraised and scrapped if we bring them to the Salvagers' starbase in the \[salvager_enclave_system.GetName\] system.

**Condition** (this text is used if):

- Country flag *"has_organic_scrappable_fleet"* is set

## Description variant 3 of 3

Of course! Our service is straightforward: bring a fleet in here to \[salvager_enclave_system.GetName\], and give us a hail. Once we verify ownership, we can provide you with a list of estimates. We'll then take possession, and your reclaimed materials will be with you in no time.

Oh, also: no scrapping of others' merchandise! We do not want to suffer through the kind of conflict that can bring up - not again, at least...

We can have our ships appraised and scrapped if we bring them to the Salvagers' starbase in the \[salvager_enclave_system.GetName\] system.

**Condition** (this text is used if):

- **Not:** Country flag *"has_scrappable_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Target "salvager enclave system":**
    - **For any fleet in system where:**
      - The owner exists
      - Fleet Can Be Scrapped: **yes**
- **Then do:**
  - Set country flag *"has_scrappable_fleet"*
  - **Target "salvager enclave system":**
    - **Ordered Fleet In System:**
      - **Where:**
        - Fleet Can Be Scrapped: **yes**
        - **Not all of these:**
          - Target "scrappable fleet 1" exists
          - Is the same as Target "scrappable fleet 1"
      - Order By: Trigger:Fleet Power
      - Inverse: **yes**
      - +0 Position
      - Remember this as target *"scrappable_fleet_1"*
      - Salvager Enclave Scrap Fleet Estimate: **yes**
    - **Ordered Fleet In System:**
      - **Where:**
        - Fleet Can Be Scrapped: **yes**
        - **None of these:**
          - Target "scrappable fleet 1" exists AND Is the same as Target "scrappable fleet 1"
          - Target "scrappable fleet 2" exists
      - Order By: Trigger:Fleet Power
      - Inverse: **no**
      - +0 Position
      - Remember this as target *"scrappable_fleet_2"*
      - Salvager Enclave Scrap Fleet Estimate: **yes**
    - **Random Fleet In System:**
      - **Where:**
        - Fleet Can Be Scrapped: **yes**
        - **None of these:**
          - Target "scrappable fleet 1" exists AND Is the same as Target "scrappable fleet 1"
          - Target "scrappable fleet 2" exists AND Is the same as Target "scrappable fleet 2"
          - Target "scrappable fleet 3" exists
      - Remember this as target *"scrappable_fleet_3"*
      - Salvager Enclave Scrap Fleet Estimate: **yes**
    - **Random Fleet In System:**
      - **Where:**
        - Fleet Can Be Scrapped: **yes**
        - **None of these:**
          - Target "scrappable fleet 1" exists AND Is the same as Target "scrappable fleet 1"
          - Target "scrappable fleet 2" exists AND Is the same as Target "scrappable fleet 2"
          - Target "scrappable fleet 3" exists AND Is the same as Target "scrappable fleet 3"
          - Target "scrappable fleet 4" exists
      - Remember this as target *"scrappable_fleet_4"*
      - Salvager Enclave Scrap Fleet Estimate: **yes**

## Options (6)

1. Good to know. About your other services...
2. Scrap the \[scrappable_fleet_1.GetName\].
3. Scrap the \[scrappable_fleet_2.GetName\].
4. Scrap the \[scrappable_fleet_3.GetName\].
5. Scrap the \[scrappable_fleet_4.GetName\].
6. Goodbye.

## Option 1 of 6: Good to know. About your other services...

Button text key: `enclave.310.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.305](https://www.stnewhorizons.org/ai/events/enclave.305.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)

## Option 2 of 6: Scrap the \[scrappable_fleet_1.GetName\].

Button text key: `enclave.310.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least -300
  - `mult = -1`

### Shows if

The option is only shown if:

- Target "scrappable fleet 1" exists

### Effects

- Gain Energy Credits -300
- **If the following is true:**
  - **Target "scrappable fleet 1":**
    - Fleet flag *"scrap_organic_fleet"* is set
- **Then do:**
  - *$@ScrapOrganicCost|Y$ (cleaning fees)*
  - *We will receive:*
  - **Tooltip info:**
    - **Target "scrappable fleet 1":**
      - Gain Alloys +1, Mult scrap_value
      - Gain Food +600
  - *Opinion: +5*
  - ***Behind the scenes:***
    - Gain Energy Credits -200
    - **Target "salvager enclave country":**
      - **Add Trust:**
        - Who: Root
        - `amount = 5`
  - Set country flag *"salvager_enclave_scrapping_organic"* (1800 days)
  - ***Behind the scenes:***
    - **The root scope:**
      - Set country flag *"you_monster_achievement"*
- **Otherwise:**
  - *We will receive:*
  - **Tooltip info:**
    - **Target "scrappable fleet 1":**
      - Gain Alloys +1, Mult scrap_value
  - *Opinion: +10*
  - ***Behind the scenes:***
    - **Target "salvager enclave country":**
      - **Add Trust:**
        - Who: Root
        - `amount = 10`
- ***Behind the scenes:***
  - Set country flag *"salvager_enclave_recently_scrapped"* (1800 days)
  - **Set Saved Date:**
    - Key: Salvager Scrap Timer
    - +1800 Days From Present
    - +1800 Expires
  - Set variable *"scrap_value_due"* = event_target:scrappable_fleet_1.scrap_value
  - **Target "scrappable fleet 1":**
    - Trigger event [enclave.311](https://www.stnewhorizons.org/ai/events/enclave.311.md)
  - Trigger event [enclave.315](https://www.stnewhorizons.org/ai/events/enclave.315.md)

### Triggers events

- [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md)
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`)

### Flags set

`salvager_enclave_recently_scrapped`, `salvager_enclave_scrapping_organic`, `you_monster_achievement`

## Option 3 of 6: Scrap the \[scrappable_fleet_2.GetName\].

Button text key: `enclave.310.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least -300
  - `mult = -1`

### Shows if

The option is only shown if:

- Target "scrappable fleet 2" exists

### Effects

- Gain Energy Credits -300
- **If the following is true:**
  - **Target "scrappable fleet 2":**
    - Fleet flag *"scrap_organic_fleet"* is set
- **Then do:**
  - *$@ScrapOrganicCost|Y$ (cleaning fees)*
  - *We will receive:*
  - **Tooltip info:**
    - **Target "scrappable fleet 2":**
      - Gain Alloys +1, Mult scrap_value
      - Gain Food +600
  - *Opinion: +5*
  - ***Behind the scenes:***
    - Gain Energy Credits -200
    - **Target "salvager enclave country":**
      - **Add Trust:**
        - Who: Root
        - `amount = 5`
  - Set country flag *"salvager_enclave_scrapping_organic"* (1800 days)
  - ***Behind the scenes:***
    - **The root scope:**
      - Set country flag *"you_monster_achievement"*
- **Otherwise:**
  - *We will receive:*
  - **Tooltip info:**
    - **Target "scrappable fleet 2":**
      - Gain Alloys +1, Mult scrap_value
  - *Opinion: +10*
  - ***Behind the scenes:***
    - **Target "salvager enclave country":**
      - **Add Trust:**
        - Who: Root
        - `amount = 10`
- ***Behind the scenes:***
  - Set country flag *"salvager_enclave_recently_scrapped"* (1800 days)
  - **Set Saved Date:**
    - Key: Salvager Scrap Timer
    - +1800 Days From Present
    - +1800 Expires
  - Set variable *"scrap_value_due"* = event_target:scrappable_fleet_2.scrap_value
  - **Target "scrappable fleet 2":**
    - Trigger event [enclave.311](https://www.stnewhorizons.org/ai/events/enclave.311.md)
  - Trigger event [enclave.315](https://www.stnewhorizons.org/ai/events/enclave.315.md)

### Triggers events

- [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md)
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`)

### Flags set

`salvager_enclave_recently_scrapped`, `salvager_enclave_scrapping_organic`, `you_monster_achievement`

## Option 4 of 6: Scrap the \[scrappable_fleet_3.GetName\].

Button text key: `enclave.310.d`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least -300
  - `mult = -1`

### Shows if

The option is only shown if:

- Target "scrappable fleet 3" exists

### Effects

- Gain Energy Credits -300
- **If the following is true:**
  - **Target "scrappable fleet 3":**
    - Fleet flag *"scrap_organic_fleet"* is set
- **Then do:**
  - *$@ScrapOrganicCost|Y$ (cleaning fees)*
  - *We will receive:*
  - **Tooltip info:**
    - **Target "scrappable fleet 3":**
      - Gain Alloys +1, Mult scrap_value
      - Gain Food +600
  - *Opinion: +5*
  - ***Behind the scenes:***
    - Gain Energy Credits -200
    - **Target "salvager enclave country":**
      - **Add Trust:**
        - Who: Root
        - `amount = 5`
  - Set country flag *"salvager_enclave_scrapping_organic"* (1800 days)
  - ***Behind the scenes:***
    - **The root scope:**
      - Set country flag *"you_monster_achievement"*
- **Otherwise:**
  - *We will receive:*
  - **Tooltip info:**
    - **Target "scrappable fleet 3":**
      - Gain Alloys +1, Mult scrap_value
  - *Opinion: +10*
  - ***Behind the scenes:***
    - **Target "salvager enclave country":**
      - **Add Trust:**
        - Who: Root
        - `amount = 10`
- ***Behind the scenes:***
  - Set country flag *"salvager_enclave_recently_scrapped"* (1800 days)
  - **Set Saved Date:**
    - Key: Salvager Scrap Timer
    - +1800 Days From Present
    - +1800 Expires
  - Set variable *"scrap_value_due"* = event_target:scrappable_fleet_3.scrap_value
  - **Target "scrappable fleet 3":**
    - Trigger event [enclave.311](https://www.stnewhorizons.org/ai/events/enclave.311.md)
  - Trigger event [enclave.315](https://www.stnewhorizons.org/ai/events/enclave.315.md)

### Triggers events

- [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md)
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`)

### Flags set

`salvager_enclave_recently_scrapped`, `salvager_enclave_scrapping_organic`, `you_monster_achievement`

## Option 5 of 6: Scrap the \[scrappable_fleet_4.GetName\].

Button text key: `enclave.310.e`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least -300
  - `mult = -1`

### Shows if

The option is only shown if:

- Target "scrappable fleet 4" exists

### Effects

- Gain Energy Credits -300
- **If the following is true:**
  - **Target "scrappable fleet 4":**
    - Fleet flag *"scrap_organic_fleet"* is set
- **Then do:**
  - *$@ScrapOrganicCost|Y$ (cleaning fees)*
  - *We will receive:*
  - **Tooltip info:**
    - **Target "scrappable fleet 4":**
      - Gain Alloys +1, Mult scrap_value
      - Gain Food +600
  - *Opinion: +5*
  - ***Behind the scenes:***
    - Gain Energy Credits -200
    - **Target "salvager enclave country":**
      - **Add Trust:**
        - Who: Root
        - `amount = 5`
  - Set country flag *"salvager_enclave_scrapping_organic"* (1800 days)
  - ***Behind the scenes:***
    - **The root scope:**
      - Set country flag *"you_monster_achievement"*
- **Otherwise:**
  - *We will receive:*
  - **Tooltip info:**
    - **Target "scrappable fleet 4":**
      - Gain Alloys +1, Mult scrap_value
  - *Opinion: +10*
  - ***Behind the scenes:***
    - **Target "salvager enclave country":**
      - **Add Trust:**
        - Who: Root
        - `amount = 10`
- ***Behind the scenes:***
  - Set country flag *"salvager_enclave_recently_scrapped"* (1800 days)
  - **Set Saved Date:**
    - Key: Salvager Scrap Timer
    - +1800 Days From Present
    - +1800 Expires
  - Set variable *"scrap_value_due"* = event_target:scrappable_fleet_4.scrap_value
  - **Target "scrappable fleet 4":**
    - Trigger event [enclave.311](https://www.stnewhorizons.org/ai/events/enclave.311.md)
  - Trigger event [enclave.315](https://www.stnewhorizons.org/ai/events/enclave.315.md)

### Triggers events

- [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md)
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`)

### Flags set

`salvager_enclave_recently_scrapped`, `salvager_enclave_scrapping_organic`, `you_monster_achievement`

## Option 6 of 6: Goodbye.

Button text key: `GOODBYE`

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"has_scrappable_fleet"*
- Remove country flag *"has_organic_scrappable_fleet"*

## Triggered By (5)

Events that fire this event:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - via option 1 "We'd like to scrap a fleet."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`) - via option 1 "We'd like to scrap a fleet."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`) - via option 1 "We'd like to scrap a fleet."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.341.md) (`enclave.341`) - via option 1 "We'd like to scrap a fleet."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.342.md) (`enclave.342`) - via option 1 "We'd like to scrap a fleet."

## Triggers (3)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - from option 1
- [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md) - from option 2, option 3, option 4, option 5
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`) - from option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`) <- **this event**

## Flags set by this event

`has_scrappable_fleet`, `salvager_enclave_recently_scrapped`, `salvager_enclave_scrapping_organic`, `you_monster_achievement`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
