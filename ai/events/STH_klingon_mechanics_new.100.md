# The \[Root.GetName\]

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.100`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.100](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** The \[Root.GetName\] (text key `STH_klingon_mechanics.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Qapla', \[Root.Owner.GetRulerTitle\]! I am Epetai \[houseLeader.GetName\] of the \[factionCountryTemp.GetName\]. My house stands ready to serve.

## Description variant 2 of 3

nuqneH', \[Root.Owner.GetRulerTitle\]. I am Epetai \[houseLeader.GetName\] of the \[factionCountryTemp.GetName\]. Do not waste my time with idle conversation.

## Description variant 3 of 3

qaleghqa'neS, Epetai \[Root.GetRulerName\]. It is I \[houseLeader.GetName\], Gin'tak of our house while you lead the Empire to glory. How may I serve today?

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Subject:**
  - **Where:**
    - Country type is **Great House**
  - **Every Owned Ship:**
    - **Where:**
      - Ship size is **Great House Starbase**
    - **Starbase:**
      - **If the following is true:**
        - **Not:** Has Starbase Module: Shipyard
      - **Then do:**
        - **Set starbase module:**
          - +1 Slot
          - Module: Shipyard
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

## Options (9)

1. Grant administration of a planet.
2. Remove control of a planet.
3. Remove control of a system.
4. Bestow titles and relics.
5. Dispense discommendation.
6. Restore honour.
7. Take control of House Fleet.
8. Transfer a fleet to this house.
9. Close channel.

## Option 1 of 9: Grant administration of a planet.

Button text key: `STH_klingon_mechanics_new.100.a`

### Effects

- Trigger event [STH_klingon_mechanics_new.101](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md)
- **FROMFROM:**
  - Set country flag *"factionCountryTemp"* (1 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)

### Flags set

`factionCountryTemp`

## Option 2 of 9: Remove control of a planet.

Button text key: `STH_klingon_mechanics_new.100.b`

### Effects

- Trigger event [STH_klingon_mechanics_new.102](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.102.md)
- **FROMFROM:**
  - Set country flag *"factionCountryTemp"* (1 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.1`

### Triggers events

- [Remove planet from Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.102.md) (`STH_klingon_mechanics_new.102`)

### Flags set

`factionCountryTemp`

## Option 3 of 9: Remove control of a system.

Button text key: `STH_klingon_mechanics_new.100.e`

### Effects

- Trigger event [STH_klingon_mechanics_new.110](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.110.md)
- **FROMFROM:**
  - Set country flag *"factionCountryTemp"* (1 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.1`

### Triggers events

- [Remove Great House Control of a System](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.110.md) (`STH_klingon_mechanics_new.110`)

### Flags set

`factionCountryTemp`

## Option 4 of 9: Bestow titles and relics.

Button text key: `STH_klingon_mechanics.100.c`

### Effects

- Trigger event [STH_klingon_mechanics_new.103](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.103.md)
- **Target "factionCountryTemp":**
  - Set country flag *"great_house_temp_bestow"* (2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Award Titles and Honours](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.103.md) (`STH_klingon_mechanics_new.103`)

### Flags set

`great_house_temp_bestow`

## Option 5 of 9: Dispense discommendation.

Button text key: `STH_klingon_mechanics.100.d`

### Requires

The option can only be picked if:

- **Target "factionCountryTemp":**
  - **Not:** Country flag *"striped_house_honour"* is set

### Shows if

The option is only shown if:

- **Target "factionCountryTemp":**
  - **Not:** Country flag *"striped_house_honour"* is set

### Effects

- **Target "factionCountryTemp":**
  - Set country flag *"great_house_temp_discom"* (1 days)
- Trigger event [STH_klingon_mechanics_new.104](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.104.md)

### Triggers events

- [Dispense Discommendation](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.104.md) (`STH_klingon_mechanics_new.104`)

### Flags set

`great_house_temp_discom`

## Option 6 of 9: Restore honour.

Button text key: `STH_klingon_mechanics.100.e`

### Requires

The option can only be picked if:

- **Target "factionCountryTemp":**
  - Has active modifier **We have been stripped of our honour! This shameful act has caused major discontent amongst our warriors and left our House looking weak for the encircling petaQ!. Happiness: -50% Faction Influence: -50%**

### Shows if

The option is only shown if:

- **Target "factionCountryTemp":**
  - Has active modifier **We have been stripped of our honour! This shameful act has caused major discontent amongst our warriors and left our House looking weak for the encircling petaQ!. Happiness: -50% Faction Influence: -50%**

### Effects

- **Target "factionCountryTemp":**
  - Set country flag *"factionCountryTemp"* (1 days)
- Trigger event [STH_klingon_mechanics_new.105](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.105.md)

### Triggers events

- [Restore House Honour](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.105.md) (`STH_klingon_mechanics_new.105`)

### Flags set

`factionCountryTemp`

## Option 7 of 9: Take control of House Fleet.

Button text key: `STH_klingon_mechanics_new.100.c`

### Effects

- **FROMFROM:**
  - Set country flag *"factionCountryTemp"* (1 days)
- Trigger event [STH_klingon_mechanics_new.106](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.106.md)

### Triggers events

- [Commandeer a Fleet](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.106.md) (`STH_klingon_mechanics_new.106`)

### Flags set

`factionCountryTemp`

## Option 8 of 9: Transfer a fleet to this house.

Button text key: `STH_klingon_mechanics_new.100.d`

### Effects

- **FROMFROM:**
  - Set country flag *"factionCountryTemp"* (1 days)
- Trigger event [STH_klingon_mechanics_new.107](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.107.md)

### Triggers events

- [Gift a Fleet](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.107.md) (`STH_klingon_mechanics_new.107`)

### Flags set

`factionCountryTemp`

## Option 9 of 9: Close channel.

Button text key: `STH_klingon_mechanics.100.z`

### Effects

- **For every country:**
  - **Where:**
    - Country flag *"factionCountryTemp"* is set
  - Remove country flag *"factionCountryTemp"*

## Triggered By (10)

Events that fire this event:

- [`STH_klingon_mechanics.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.90.md) - via its own effects (not a specific option)
- [`STH_klingon_mechanics_new.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.90.md) - via its own effects (not a specific option)
- [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`) - via option 7 "Back."
- [Remove planet from Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.102.md) (`STH_klingon_mechanics_new.102`) - via option 7 "Back."
- [Award Titles and Honours](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.103.md) (`STH_klingon_mechanics_new.103`) - via option 13 "Back."
- [Dispense Discommendation](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.104.md) (`STH_klingon_mechanics_new.104`) - via option 2 "Back."
- [Restore House Honour](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.105.md) (`STH_klingon_mechanics_new.105`) - via option 2 "Back."
- [Commandeer a Fleet](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.106.md) (`STH_klingon_mechanics_new.106`) - via option 4 "Back."
- [Gift a Fleet](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.107.md) (`STH_klingon_mechanics_new.107`) - via option 4 "Back."
- [Remove Great House Control of a System](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.110.md) (`STH_klingon_mechanics_new.110`) - via option 7 "Back."

## Triggers (8)

Events this event fires:

- [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`) - from option 1
- [Remove planet from Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.102.md) (`STH_klingon_mechanics_new.102`) - from option 2
- [Award Titles and Honours](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.103.md) (`STH_klingon_mechanics_new.103`) - from option 4
- [Dispense Discommendation](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.104.md) (`STH_klingon_mechanics_new.104`) - from option 5
- [Restore House Honour](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.105.md) (`STH_klingon_mechanics_new.105`) - from option 6
- [Commandeer a Fleet](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.106.md) (`STH_klingon_mechanics_new.106`) - from option 7
- [Gift a Fleet](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.107.md) (`STH_klingon_mechanics_new.107`) - from option 8
- [Remove Great House Control of a System](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.110.md) (`STH_klingon_mechanics_new.110`) - from option 3

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) <- **this event**

## Flags set by this event

`factionCountryTemp`, `great_house_temp`, `great_house_temp_bestow`, `great_house_temp_discom`, `houseSecondLeader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
