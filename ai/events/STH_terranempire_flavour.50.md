# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.50`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.50](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_emperorAssassination4` ([image](https://www.stnewhorizons.org/pictures/emperorAssassination4.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

The change in power after the death of a powerful monarch often offers a short period where schemes are placed into motion and those oppressed by the previous ruler make their moves.

As \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] ascends to the throne of the \[Root.GetName\], the first goal should be to quell the internal threats to their rule.

Think carefully, as the reign of \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] depends upon it.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- ruler exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_emperorAssassination_cooldown"* (30 days)
- **Ruler:**
  - Remember this as target *"terranEmperor"*

## Options (9)

1. Bribe opponents with gifts.
2. Lavish opponents with gifts.
3. Assassinate major rival.
4. Orate to the whole \[Root.GetName\].
5. Execute prominent rebels with Zefram Cochrane's Shotgun.
6. Great monuments should be built to my greatness.
7. Reform Terran military structure.
8. Political Backstabbing.
9. Activate the Tantalus Field.

## Option 1 of 9: Bribe opponents with gifts.

Button text key: `STH_terranempire_flavour.50.a`

**Tooltip:** *This action will bribe the enemies of \[terranEmperor.GetName\], and has a higher chance of success if \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has any of the following traits: From the Ranks, Deep Connections, Investor* (key `interregnum_disperse_gifts_tooltip.name`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 999

### Effects

- Huge Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **4:**
      - **Modifier:**
        - `factor = 2`
        - **Target "terranEmperor":**
          - Has trait **From the Ranks**
      - **Modifier:**
        - `add = 8`
        - **Target "terranEmperor":**
          - Has trait **Deep Connections**
      - **Modifier:**
        - `add = 10`
        - **Target "terranEmperor":**
          - Has trait **Investor**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranEmperor":**
          - Has trait **Logistic Understanding**
      - Trigger event [STH_terranempire_flavour.60](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.60.md) after 90 days (random delay up to 180 days)
    - **4:**
      - Trigger event [STH_terranempire_flavour.61](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.61.md) after 90 days (random delay up to 180 days)
    - **1:**
      - Trigger event [STH_terranempire_flavour.62](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) after 90 days (random delay up to 180 days)

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.60.md) (`STH_terranempire_flavour.60`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.61.md) (`STH_terranempire_flavour.61`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`)

## Option 2 of 9: Lavish opponents with gifts.

Button text key: `STH_terranempire_flavour.50.b`

**Tooltip:** *This action will bribe the enemies of \[terranEmperor.GetName\] with a large amount of resources, offering a high base chance of success and has an even higher chance of success if \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has any of the following traits: From the Ranks, Deep Connections, Investor* (key `interregnum_disperse_gifts2_tooltip.name`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 9999
- **Resource Stockpile Compare:**
  - Resource: Luxuries
  - Value: more than 999

### Effects

- Gain Latinum -10000, Luxuries -1000
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **14:**
      - **Modifier:**
        - `add = 10`
        - **Target "terranEmperor":**
          - Has trait **From the Ranks**
      - **Modifier:**
        - `add = 10`
        - **Target "terranEmperor":**
          - Has trait **Deep Connections**
      - **Modifier:**
        - `factor = 2`
        - **Target "terranEmperor":**
          - Has trait **Investor**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.60](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.60.md) after 90 days (random delay up to 180 days)
    - **1:**
      - Trigger event [STH_terranempire_flavour.62](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) after 90 days (random delay up to 180 days)

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.60.md) (`STH_terranempire_flavour.60`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`)

## Option 3 of 9: Assassinate major rival.

Button text key: `STH_terranempire_flavour.50.c`

**Tooltip:** *This action will attempt to assassinate a major rival of \[terranEmperor.GetName\], and has a larger chance of success if \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has any of the following traits: Eye for Talent, Deep Connections, Warlike The chance is reduced if \[terranEmperor.GetTitle\] has come From the Ranks.* (key `interregnum_assassination_tooltip.name`)

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - **Modifier:**
        - `add = 2`
        - **Target "terranEmperor":**
          - Has trait **Eye for Talent**
      - **Modifier:**
        - `add = 2`
        - **Target "terranEmperor":**
          - Has trait **Deep Connections**
      - **Modifier:**
        - `add = 2`
        - **Target "terranEmperor":**
          - Has trait **Warlike**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranEmperor":**
          - Has trait **Logistic Understanding**
      - Trigger event [STH_terranempire_flavour.65](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.65.md) after 90 days (random delay up to 180 days)
    - **1:**
      - **Modifier:**
        - `add = 2`
        - **Target "terranEmperor":**
          - Has trait **From the Ranks**
      - Trigger event [STH_terranempire_flavour.66](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.66.md) after 90 days (random delay up to 180 days)

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.65.md) (`STH_terranempire_flavour.65`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.66.md) (`STH_terranempire_flavour.66`)

## Option 4 of 9: Orate to the whole \[Root.GetName\].

Button text key: `STH_terranempire_flavour.50.d`

**Tooltip:** *This action will host a great event where \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] will orate to the entire \[Root.GetName\], and has a larger chance of success if \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has any of the following traits: Charismatic, Champion of the People, Reformer, Recruiter, From the Ranks. The chance is reduced if \[terranEmperor.GetTitle\] is Nervous.* (key `interregnum_orate_event_tooltip.name`)

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **1:**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Charismatic**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Champion of the People**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **From the Ranks**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Recruiter**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Reformer**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.67](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.67.md) after 90 days (random delay up to 180 days)
    - **1:**
      - Trigger event [STH_terranempire_flavour.68](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.68.md) after 90 days (random delay up to 180 days)
    - **1:**
      - **Modifier:**
        - `add = 9`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.69](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.69.md) after 90 days (random delay up to 180 days)

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.67.md) (`STH_terranempire_flavour.67`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.68.md) (`STH_terranempire_flavour.68`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.69.md) (`STH_terranempire_flavour.69`)

## Option 5 of 9: Execute prominent rebels with Zefram Cochrane's Shotgun.

Button text key: `STH_terranempire_flavour.50.e`

**Tooltip:** *This action will host a execution where \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] will execute prominent rebels and promise they will protect the \[Root.GetName\], and has a larger chance of success if \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has any of the following traits: Warlike, Fortifier, Charismatic. This is available only if no relic is on cooldown, and will put all relics onto cooldown for 10 years. Failure may spark a wider rebellion.* (key `interregnum_zefram_shotgun_tooltip.name`)

### Requires

The option can only be picked if:

- Has Relic: Zefram Cochrane's Shotgun
- **Not:** Has active modifier **Relic Activation Cooldown**

### Effects

- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - **Randomly choose one of:**
    - **5:**
      - **Modifier:**
        - `factor = 2`
        - **Target "terranEmperor":**
          - Has trait **Charismatic**
      - **Modifier:**
        - `factor = 2`
        - **Target "terranEmperor":**
          - Has trait **Warlike**
      - **Modifier:**
        - `factor = 2`
        - **Target "terranEmperor":**
          - Has trait **Fortifier**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.70](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.70.md) after 90 days (random delay up to 180 days)
    - **1:**
      - Trigger event [STH_terranempire_flavour.71](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.71.md) after 90 days (random delay up to 180 days)

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.70.md) (`STH_terranempire_flavour.70`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.71.md) (`STH_terranempire_flavour.71`)

## Option 6 of 9: Great monuments should be built to my greatness.

Button text key: `STH_terranempire_flavour.50.f`

**Tooltip:** *The old icons of the previous Emperor will be torn down and replaced by new icons featuring \[terranEmperor.GetTitle\] \[terranEmperor.GetName\], and has a larger chance of success if \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has any of the following traits: Urbaniser, Art Aficionado, Learned, Investor, Architectural Sense, World Shaperr, Mining Rush.* (key `interregnum_iconoclasm_tooltip.name`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: more than 1999

### Effects

- Gain Minerals -2000
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - **Modifier:**
        - `add = 8`
        - **Target "terranEmperor":**
          - Has trait **Urbaniser**
      - **Modifier:**
        - `add = 18`
        - **Target "terranEmperor":**
          - Has trait **Art Aficionado**
      - **Modifier:**
        - `add = 4`
        - **Target "terranEmperor":**
          - Has trait **Learned**
      - **Modifier:**
        - `add = 10`
        - **Target "terranEmperor":**
          - Has trait **Architectural Sense**
      - **Modifier:**
        - `add = 8`
        - **Target "terranEmperor":**
          - Has trait **World Shaper**
      - **Modifier:**
        - `add = 8`
        - **Target "terranEmperor":**
          - Has trait **Mining Rush**
      - **Modifier:**
        - `add = 4`
        - **Target "terranEmperor":**
          - Has trait **Investor**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.72](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.72.md) after 90 days (random delay up to 180 days)
    - **1:**
      - Trigger event [STH_terranempire_flavour.73](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.73.md) after 90 days (random delay up to 180 days)

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.72.md) (`STH_terranempire_flavour.72`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.73.md) (`STH_terranempire_flavour.73`)

## Option 7 of 9: Reform Terran military structure.

Button text key: `STH_terranempire_flavour.50.g`

**Tooltip:** *This military is too powerful, but \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] could reform it, removing enemies from positions of power. This has a larger chance of success if \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has any of the following traits: Any Ship Focus, Reformer, Fleet Organizer, Military Pioneer, Logistic Understanding.* (key `interregnum_terran_reform_tooltip.name`)

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - **Modifier:**
        - `add = 4`
        - **Target "terranEmperor":**
          - Has trait **Logistic Understanding**
      - **Modifier:**
        - `add = 8`
        - **Target "terranEmperor":**
          - Has trait **Military Pioneer**
      - **Modifier:**
        - `add = 4`
        - **Target "terranEmperor":**
          - Has trait **Fleet Organizer**
      - **Modifier:**
        - `add = 8`
        - **Target "terranEmperor":**
          - Has trait **Reformer**
      - **Modifier:**
        - `add = 2`
        - **Target "terranEmperor":**
          - Has trait **Destroyer Production Focus**
      - **Modifier:**
        - `add = 2`
        - **Target "terranEmperor":**
          - Has trait **Cruiser Production Focus**
      - **Modifier:**
        - `add = 2`
        - **Target "terranEmperor":**
          - Has trait **Battleship Production Focus**
      - **Modifier:**
        - `add = 2`
        - **Target "terranEmperor":**
          - Has trait **Patrol Frigate Focus**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.74](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.74.md) after 90 days (random delay up to 180 days)
    - **1:**
      - Trigger event [STH_terranempire_flavour.75](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.75.md) after 90 days (random delay up to 180 days)

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.74.md) (`STH_terranempire_flavour.74`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.75.md) (`STH_terranempire_flavour.75`)

## Option 8 of 9: Political Backstabbing.

Button text key: `STH_terranempire_flavour.50.h`

**Tooltip:** *The aristocracy is too powerful, but \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] can use them against each other, removing enemies from positions of power. This has a larger chance of success if \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has any of the following traits: Deep Connections, Charismatic, Champion of the People. The chance is reduced if they have come From the Ranks or are known to be Nervous* (key `interregnum_political_wiles_tooltip.name`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 199

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **1:**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Charismatic**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Champion of the People**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Deep Connections**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.76](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.76.md) after 90 days (random delay up to 180 days)
    - **1:**
      - **Modifier:**
        - `factor = 2`
        - **Target "terranEmperor":**
          - Has trait **From the Ranks**
      - **Modifier:**
        - `factor = 2`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.77](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.77.md) after 90 days (random delay up to 180 days)

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.76.md) (`STH_terranempire_flavour.76`)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.77.md) (`STH_terranempire_flavour.77`)

## Option 9 of 9: Activate the Tantalus Field.

Button text key: `STH_terranempire_flavour.50.i`

**Tooltip:** *The Tantalus device ensures your political and military opponents are dealt with quickly and conveniently. This option always succeeds.* (key `interregnum_tantalus_device_tooltip.name`)

### Shows if

The option is only shown if:

- Has Relic: Tantalus Device

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terranempire_flavour.78](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.78.md) after 90 days (random delay up to 180 days)

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.78.md) (`STH_terranempire_flavour.78`)

## Triggered By (1)

Events that fire this event:

- [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md) - via its own effects (not a specific option)

## Triggers (17)

Events this event fires:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.60.md) (`STH_terranempire_flavour.60`) - from option 1, option 2
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.61.md) (`STH_terranempire_flavour.61`) - from option 1
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`) - from option 1, option 2
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.65.md) (`STH_terranempire_flavour.65`) - from option 3
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.66.md) (`STH_terranempire_flavour.66`) - from option 3
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.67.md) (`STH_terranempire_flavour.67`) - from option 4
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.68.md) (`STH_terranempire_flavour.68`) - from option 4
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.69.md) (`STH_terranempire_flavour.69`) - from option 4
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.70.md) (`STH_terranempire_flavour.70`) - from option 5
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.71.md) (`STH_terranempire_flavour.71`) - from option 5
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.72.md) (`STH_terranempire_flavour.72`) - from option 6
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.73.md) (`STH_terranempire_flavour.73`) - from option 6
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.74.md) (`STH_terranempire_flavour.74`) - from option 7
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.75.md) (`STH_terranempire_flavour.75`) - from option 7
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.76.md) (`STH_terranempire_flavour.76`) - from option 8
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.77.md) (`STH_terranempire_flavour.77`) - from option 8
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.78.md) (`STH_terranempire_flavour.78`) - from option 9

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) <- **this event**

## Flags set by this event

`sth_emperorAssassination_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
