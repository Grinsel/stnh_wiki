# Incoming Message

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.300`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.300](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Incoming Message (text key `STH_klingon_mechanics_new.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Greetings, \[ROOT.GetName\], you stand before the noble \[factionCountryTemp.GetName\], what is it that you require?

## Description variant 2 of 4

Honoured greetings to our friends in \[ROOT.GetName\] from the noble \[factionCountryTemp.GetName\], how can we aid you today?

## Description variant 3 of 4

You dare stand in front of the mighty \[factionCountryTemp.GetName\]? Hahaha What can we do for your honourless empire?

## Description variant 4 of 4

nuq DaneH, qatlh bIpumchoH? nuq DaneH, qatlh bIpumchoH?! nuq DaneH, qatlh bIpumchoH??!

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryEngaged"* is set
  - Remember this as target *"factionCountryTemp"*
  - **If the following is true:**
    - The leader exists
    - **This scope -> The leader:**
      - **Not:** Is the same as The root scope -> The leader
  - **Then do:**
    - Set country flag *"great_house_temp"* (1 days)
    - **The leader:**
      - Remember this as target *"houseLeader"*
  - **Otherwise:**
    - **If the following is true:**
      - Target "factionCountryEngaged" exists
      - **For any owned leader where:**
        - Leader flag *"houseSecondLeader"* is set
    - **Then do:**
      - **Pick a random owned leader:**
        - **Where:**
          - Leader flag *"houseSecondLeader"* is set
        - Remember this as target *"houseLeader"*
      - Set country flag *"great_house_temp"* (1 days)
    - **Otherwise, if:**
      - Target "factionCountryTemp" exists
    - **Then do:**
      - Set country flag *"great_house_temp"* (1 days)
      - **Create a new leader:**
        - Name:
        - Class: Official
        - Gender: Male
        - **Effect:**
          - Remember this as target *"houseLeader"*
          - Set leader flag *"houseSecondLeader"*

## Options (8)

1. We Close our borders to you.
2. We Open our borders to you.
3. We do not understand you.
4. Offer a bribe to improve relations.
5. Attempt to purchase a cloaking device.
6. Convince them to betray the Empire.
7. Transfer a fleet to this house.
8. Close channel.

## Option 1 of 8: We Close our borders to you.

Button text key: `STH_klingon_mechanics_new.300.a`

### Requires

The option can only be picked if:

- **Not:** Has Closed Borders: Event Target:FactionCountryTemp

### Shows if

The option is only shown if:

- **For any relation where:**
  - Country flag *"klingon_empire"* is set

### Effects

- **Set Closed Borders:**
  - Who: Event Target:FactionCountryTemp
  - Status: **yes**
  - +0 Forced

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Option 2 of 8: We Open our borders to you.

Button text key: `STH_klingon_mechanics_new.300.b`

### Requires

The option can only be picked if:

- **Not:** Has Closed Borders: Event Target:FactionCountryTemp

### Shows if

The option is only shown if:

- **For any relation where:**
  - Country flag *"klingon_empire"* is set

### Effects

- **Set Closed Borders:**
  - Who: Event Target:FactionCountryTemp
  - Status: **no**
  - +0 Forced

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.1`

## Option 3 of 8: We do not understand you.

Button text key: `STH_klingon_mechanics_new.300.c`

### Shows if

The option is only shown if:

- **None of the following:**
  - **For any relation where:**
    - Country flag *"klingon_empire"* is set

### Effects

- **Response text:** tlhIngan wo' voDleH laHlIj tlhIngan wo'.
- *Dialog only - no gameplay effects*

## Option 4 of 8: Offer a bribe to improve relations.

Button text key: `STH_klingon_mechanics_new.300.d`

### Requires

The option can only be picked if:

- Has Latinum: Amount: at least 500
- **Not:** Country flag *"klingon_houses_bribe_cooldown"* is set

### Shows if

The option is only shown if:

- **For any relation where:**
  - Country flag *"klingon_empire"* is set

### Effects

- Set country flag *"klingon_houses_bribe_country"* (10 days)
- Large Fixed Latinum Cost: **yes**
- **Target "factionCountryTemp":**
  - Massive Fixed Latinum Reward: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - **Modifier:**
        - `add = 5`
        - **Target "factionCountryTemp":**
          - **Opinion Level:**
            - Who: Root
            - Level: at least good
      - **Target "factionCountryTemp":**
        - Set country flag *"factionCountryTempBribe"* (5 days)
      - Trigger event [STH_klingon_mechanics_new.301](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.301.md) after 2 days
      - Set country flag *"klingon_houses_bribe_cooldown"* (900 days)
    - **10:**
      - **Modifier:**
        - `add = 5`
        - **Target "factionCountryTemp":**
          - **Opinion Level:**
            - Who: Root
            - Level: at most poor
      - **Target "factionCountryTemp":**
        - Set country flag *"factionCountryTempBribe"* (5 days)
      - Trigger event [STH_klingon_mechanics_new.302](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.302.md) after 2 days
      - Set country flag *"klingon_houses_bribe_cooldown"* (360 days)

### Triggers events

- [Donation has been accepted](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.301.md) (`STH_klingon_mechanics_new.301`)
- [Donation has been rejected](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.302.md) (`STH_klingon_mechanics_new.302`)

### Flags set

`factionCountryTempBribe`, `klingon_houses_bribe_cooldown`, `klingon_houses_bribe_country`

## Option 5 of 8: Attempt to purchase a cloaking device.

Button text key: `STH_klingon_mechanics_new.300.e`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 300
- Has Unity: Amount: at least 100
- **Not:** Has active modifier **Borrowed Cloaking Device**
- **Target "factionCountryTemp":**
  - **Opinion Level:**
    - Who: THIS
    - Level: more than neutral

### Shows if

The option is only shown if:

- **For any relation where:**
  - Country flag *"klingon_empire"* is set

### Effects

- Huge Fixed Influence Cost: **yes**
- Medium Fixed Unity Cost: **yes**
- **Target "factionCountryTemp":**
  - Massive Fixed Influence Reward: **yes**
  - Large Fixed Unity Reward: **yes**
  - Apply opinion modifier *"opinion_house_dishonourable_action"* towards The root scope
- Apply modifier **"Borrowed Cloaking Device"** for 5000 days

## Option 6 of 8: Convince them to betray the Empire.

Button text key: `STH_klingon_mechanics_new.300.i`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 300
- Has Unity: Amount: at least 150
- **Not:** Country flag *"great_house_betrayal_cooldown"* is set

### Shows if

The option is only shown if:

- **For any relation where:**
  - Country flag *"klingon_empire"* is set

### Effects

- Huge Fixed Influence Cost: **yes**
- Gain Unity -150
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **5:**
      - **Modifier:**
        - `add = 5`
        - **Target "factionCountryTemp":**
          - **Opinion Level:**
            - Who: Event Target:Klingon Empire
            - Level: at most poor
      - **Modifier:**
        - `add = 30`
        - **Target "factionCountryTemp":**
          - Is Dishonourable House: **yes**
      - **Modifier:**
        - `add = 0`
        - **Target "factionCountryTemp":**
          - Country flag *"klingon_ruling_house"* is set
      - **Target "factionCountryTemp":**
        - Set country flag *"factionCountryBetrayal"* (5 days)
      - Trigger event [STH_klingon_mechanics_new.306](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.306.md) after 2 days
      - Set country flag *"klingon_houses_bribe_cooldown"* (900 days)
      - Set country flag *"klingon_houses_betray_country"* (30 days)
    - **20:**
      - **Modifier:**
        - `add = 5`
        - **Target "factionCountryTemp":**
          - **Opinion Level:**
            - Who: Event Target:Klingon Empire
            - Level: at least neutral
      - **Modifier:**
        - `add = 30`
        - **Target "factionCountryTemp":**
          - Is Honourable House: **yes**
      - **Target "factionCountryTemp":**
        - Set country flag *"factionCountryBetrayal"* (5 days)
      - Trigger event [STH_klingon_mechanics_new.307](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.307.md) after 2 days
      - Set country flag *"great_house_betrayal_cooldown"* (600 days)
      - Set country flag *"klingon_houses_betray_country"* (30 days)

### Triggers events

- [House Turns on the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.306.md) (`STH_klingon_mechanics_new.306`)
- [House Remains loyal](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.307.md) (`STH_klingon_mechanics_new.307`)

### Flags set

`factionCountryBetrayal`, `great_house_betrayal_cooldown`, `klingon_houses_betray_country`, `klingon_houses_bribe_cooldown`

## Option 7 of 8: Transfer a fleet to this house.

Button text key: `STH_klingon_mechanics_new.300.f`

### Requires

The option can only be picked if:

- **Not:** Country flag *"great_house_fleet_cooldown"* is set

### Shows if

The option is only shown if:

- **For any relation where:**
  - Country flag *"klingon_empire"* is set

### Effects

- **Target "factionCountryTemp":**
  - Set country flag *"factionCountryTempfleet"* (1 days)
- Trigger event [STH_klingon_mechanics_new.305](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md)

### Triggers events

- [Fleet Transfer](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md) (`STH_klingon_mechanics_new.305`)

### Flags set

`factionCountryTempfleet`

## Option 8 of 8: Close channel.

Button text key: `STH_klingon_mechanics.100.z`

### Effects

- **For every country:**
  - **Where:**
    - Country flag *"factionCountryTemp"* is set
  - Remove country flag *"factionCountryTemp"*

## Triggered By (2)

Events that fire this event:

- [`STH_klingon_mechanics_new.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.90.md) - via its own effects (not a specific option)
- [Fleet Transfer](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md) (`STH_klingon_mechanics_new.305`) - via option 5 "Back."

## Triggers (5)

Events this event fires:

- [Donation has been accepted](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.301.md) (`STH_klingon_mechanics_new.301`) - from option 4
- [Donation has been rejected](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.302.md) (`STH_klingon_mechanics_new.302`) - from option 4
- [Fleet Transfer](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md) (`STH_klingon_mechanics_new.305`) - from option 7
- [House Turns on the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.306.md) (`STH_klingon_mechanics_new.306`) - from option 6
- [House Remains loyal](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.307.md) (`STH_klingon_mechanics_new.307`) - from option 6

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [`STH_klingon_mechanics_new.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.90.md)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`) <- **this event**

## Flags set by this event

`factionCountryBetrayal`, `factionCountryTempBribe`, `factionCountryTempfleet`, `great_house_betrayal_cooldown`, `great_house_temp`, `houseSecondLeader`, `klingon_houses_betray_country`, `klingon_houses_bribe_cooldown`, `klingon_houses_bribe_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
