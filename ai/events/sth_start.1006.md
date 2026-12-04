# Galaxy Creation - Major Empires

- **Type:** Event
- **ID:** `sth_start.1006`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1006](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** Galaxy Creation - Major Empires (text key `sth_start.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The galaxy is run by the powerful, but thankfully there is always a bigger fish and the Q are the sharks!!... Now where was I?

From this screen you can define how many Star Trek main species you would like to have in this playthrough.

The empires available depend on the map you have selected and remember if you try to create all majors at once, it will take time to process, if your setup can't handle it, add them by Quadrants.

Now don't forget the powers of the Q are almighty and once an empire has been created it cannot be undone! Now go enjoy!

**Condition** (this text is used if):

- Is Tng Era: **no**

## Description variant 2 of 3

Ahh, can you smell the winds of change in the air? It's the dawn of the 2300, but It's been a long road, getting from there to here... well actually it's been a few clicks of the galactic map!

Now I suppose you will want your good pal Q to snap his fingers and transition from 2150 to 2300? Well, it's not quite that simple, I have selected the major empires for you to play as... but remember I am mending the rules of time and space here, so please wait and be patient while the magic happens!

Dev Note: Adding the TNG era technologies is a resource intensive activity and can take between 2-5mins to complete, during which time the game may freeze, allow the process to complete and it will.

**Condition** (this text is used if):

- Is Tng Era: **yes**
- Has Tng Era Mirror Scenario: **no**

## Description variant 3 of 3

Ahh the Mirror Universe is so alike, yet so different. A playground for a little chaos! Now I imagine you are going to want your benevolent Q just to snap his mighty fingers and make it 2300 already? Hah Humans are so predictable!

The course of history is so fragile and all it takes are a few small changes to set the galaxy off on a different track... I can't wait to see what will happen next Mon ami.

Dev Note: Adding the TNG era technologies is a resource intensive activity and can take between 2-5mins to complete, during which time the game may freeze, allow the process to complete and it will.

**Condition** (this text is used if):

- Has Tng Era Mirror Scenario: **yes**

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
  - Set country flag *"q_start_dummy"*
  - **If the following is true:**
    - Is Tng Era: **yes**
    - Has Tng Era Mirror Scenario: **no**
  - **Then do:**
    - **Create a new leader:**
      - Class: Official
      - Species: Event Target:HumanSpecies
      - Name: Q
      - Gender: Male
      - +55 Set Age
      - +1 Skill
      - **Effect:**
        - Change Leader Portrait: CharQTNG
        - Set leader flag *"fixPortrait"*
        - Set leader flag *"the_q"*
  - **If the following is true:**
    - Has Tng Era Mirror Scenario: **yes**
  - **Then do:**
    - **Create a new leader:**
      - Class: Official
      - Species: Event Target:HumanSpecies
      - Name: Q
      - Gender: Male
      - +55 Set Age
      - +1 Skill
      - **Effect:**
        - Change Leader Portrait: CharQMUTNG
        - Set leader flag *"fixPortrait"*
        - Set leader flag *"the_q"*
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Official
      - Species: Event Target:HumanSpecies
      - Name: Q
      - Gender: Male
      - +55 Set Age
      - +1 Skill
      - **Effect:**
        - Change Leader Portrait: CharQ
        - Set leader flag *"fixPortrait"*
        - Set leader flag *"the_q"*
  - **The newly created leader:**
    - Remember this as target *"the_q"*

## Options (12)

1. Create all major countries.
2. Create all major countries.
3. Create all major countries.
4. Create all major countries.
5. Add the Alpha Quadrant Powers.
6. Add the Beta Quadrant Powers.
7. Add the Gamma Quadrant Powers.
8. Add the Delta Quadrant Powers.
9. Manually add major Empires and Factions.
10. Progress to Minor Countries.
11. Randomise Empires.
12. I'm playing Multiplayer.

## Option 1 of 12: Create all major countries.

Button text key: `sth_start.1006.f`

**Tooltip:** *This option creates all available minor races depending on whether their homeworld spawned as part of the map size option you selected. Warning! This option is intensive and will take some time to complete as it creates all the minor empires.* (key `sth_start.1005.a.tooltip`)

### Requires

The option can only be picked if:

- Sth Mirror Maps: **no**
- **Not:** Global flag *"create_main_countries_done"* is set

### Shows if

The option is only shown if:

- Sth Size Galaxy Maps: OR Sth Botf Maps: OR Sth Lore Maps:
- Sth Mirror Maps: **no**
- Has Tng Era Mirror Scenario: **no**
- Sth Random Maps: **no**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - **If the following is true:**
    - **Not:** Galaxy Size: Milky Way Galaxy (Medium) 900+ Star Systems 30+ Empires Lore-Rich Static Galaxy The entire Milky Way inside a smaller epic map.
  - **Then do:**
    - Create All Main Countries: **yes**
    - Set global flag *"create_main_countries_done"*
    - Set global flag *"create_betaq_main_countries_done"*
    - Set global flag *"create_alphaq_main_countries_done"*
    - Set global flag *"create_gammaq_main_countries_done"*
    - Set global flag *"create_deltaq_main_countries_done"*
    - **For every country:**
      - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
    - Trigger event [sth_start.1005](https://www.stnewhorizons.org/ai/events/sth_start.1005.md)
  - **If the following is true:**
    - Galaxy Size: Milky Way Galaxy (Medium) 900+ Star Systems 30+ Empires Lore-Rich Static Galaxy The entire Milky Way inside a smaller epic map.
  - **Then do:**
    - Create All Medium Map Countries: **yes**
    - Set global flag *"create_main_countries_done"*
    - Set global flag *"create_betaq_main_countries_done"*
    - Set global flag *"create_alphaq_main_countries_done"*
    - Set global flag *"create_gammaq_main_countries_done"*
    - Set global flag *"create_deltaq_main_countries_done"*
    - **For every country:**
      - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
    - Trigger event [sth_start.1005](https://www.stnewhorizons.org/ai/events/sth_start.1005.md)

### Triggers events

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)

### Flags set

`create_alphaq_main_countries_done`, `create_betaq_main_countries_done`, `create_deltaq_main_countries_done`, `create_gammaq_main_countries_done`, `create_main_countries_done`

## Option 2 of 12: Create all major countries.

Button text key: `sth_start.1006.f`

**Tooltip:** *This option will convert all the applicable TNG era Major Empires to the TNG era. Dev Note: This is an intensive action and could take up to 10 minutes to complete, during which time the game may freeze, allow the process to complete and the next screen will appear.* (key `sth_start.1006.tng.tooltip`)

### Requires

The option can only be picked if:

- Sth Mirror Maps: **no**
- **Not:** Global flag *"create_main_countries_done"* is set

### Shows if

The option is only shown if:

- Has Tng Era Scenario: **yes**
- Has Tng Era Mirror Scenario: **no**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create All Tng Countries: **yes**
  - Set global flag *"create_main_countries_done"*
  - Set global flag *"create_betaq_main_countries_done"*
  - Set global flag *"create_alphaq_main_countries_done"*
  - Set global flag *"create_gammaq_main_countries_done"*
  - Set global flag *"create_deltaq_main_countries_done"*
  - **For every country:**
    - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
  - Trigger event [sth_tng_tech.1](https://www.stnewhorizons.org/ai/events/sth_tng_tech.1.md)

### Triggers events

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- [`sth_tng_tech.1`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.1.md)

### Flags set

`create_alphaq_main_countries_done`, `create_betaq_main_countries_done`, `create_deltaq_main_countries_done`, `create_gammaq_main_countries_done`, `create_main_countries_done`

## Option 3 of 12: Create all major countries.

Button text key: `sth_start.1006.f`

**Tooltip:** *This option will convert all the applicable TNG era Major Empires to the TNG era. Dev Note: This is an intensive action and could take up to 10 minutes to complete, during which time the game may freeze, allow the process to complete and the next screen will appear.* (key `sth_start.1006.tng.tooltip`)

### Requires

The option can only be picked if:

- Sth Mirror Maps: **yes**
- **Not:** Global flag *"create_main_countries_done"* is set

### Shows if

The option is only shown if:

- Has Tng Era Mirror Scenario: **yes**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create All Tng Mu Countries: **yes**
  - Set global flag *"create_main_countries_done"*
  - Set global flag *"create_betaq_main_countries_done"*
  - Set global flag *"create_alphaq_main_countries_done"*
  - Set global flag *"create_gammaq_main_countries_done"*
  - Set global flag *"create_deltaq_main_countries_done"*
  - **For every country:**
    - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
  - Trigger event [sth_tng_tech.1](https://www.stnewhorizons.org/ai/events/sth_tng_tech.1.md)

### Triggers events

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- [`sth_tng_tech.1`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.1.md)

### Flags set

`create_alphaq_main_countries_done`, `create_betaq_main_countries_done`, `create_deltaq_main_countries_done`, `create_gammaq_main_countries_done`, `create_main_countries_done`

## Option 4 of 12: Create all major countries.

Button text key: `sth_start.1006.f`

**Tooltip:** *This option creates all available minor races depending on whether their homeworld spawned as part of the map size option you selected. Warning! This option is intensive and will take some time to complete as it creates all the minor empires.* (key `sth_start.1005.a.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"create_main_countries_done"* is set

### Shows if

The option is only shown if:

- Sth Mirror Maps: **yes**
- Has Tng Era Mirror Scenario: **no**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create All Mu Countries: **yes**
  - Set global flag *"create_main_countries_done"*
  - Set global flag *"create_betaq_main_countries_done"*
  - Set global flag *"create_alphaq_main_countries_done"*
  - Set global flag *"create_gammaq_main_countries_done"*
  - Set global flag *"create_deltaq_main_countries_done"*
  - **For every country:**
    - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
  - Trigger event [sth_start.1005](https://www.stnewhorizons.org/ai/events/sth_start.1005.md)

### Triggers events

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)

### Flags set

`create_alphaq_main_countries_done`, `create_betaq_main_countries_done`, `create_deltaq_main_countries_done`, `create_gammaq_main_countries_done`, `create_main_countries_done`

## Option 5 of 12: Add the Alpha Quadrant Powers.

Button text key: `sth_start.1006.a`

**Tooltip:** *Add all appropriate Alpha Quadrant Major Powers.* (key `sth_start.1006.a.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"create_alphaq_main_countries_done"* is set

### Shows if

The option is only shown if:

- Sth Lore Maps: OR Sth Size Galaxy Maps: OR Sth Alphabeta Maps: OR Sth Mirror Maps: OR Sth Botf Maps:

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_start.1006](https://www.stnewhorizons.org/ai/events/sth_start.1006.md)
- ***Behind the scenes:***
  - Create Alphaq Main Countries: **yes**
  - Set global flag *"create_alphaq_main_countries_done"*
  - Set global flag *"create_main_countries_done"*
  - **If the following is true:**
    - Sth Mirror Maps: **yes**
  - **Then do:**
    - Trigger event [STH_MirrorUniverse_event.999](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md)
  - **For every country:**
    - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Triggers events

- [`STH_MirrorUniverse_event.999`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md)
- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`)

### Flags set

`create_alphaq_main_countries_done`, `create_main_countries_done`

## Option 6 of 12: Add the Beta Quadrant Powers.

Button text key: `sth_start.1006.b`

**Tooltip:** *Add all appropriate Beta Quadrant Major Powers.* (key `sth_start.1006.b.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"create_betaq_main_countries_done"* is set

### Shows if

The option is only shown if:

- Sth Lore Maps: OR Sth Size Galaxy Maps: OR Sth Alphabeta Maps: OR Sth Mirror Maps: OR Sth Botf Maps:

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_start.1006](https://www.stnewhorizons.org/ai/events/sth_start.1006.md)
- ***Behind the scenes:***
  - Create Bethaq Main Countries: **yes**
  - Set global flag *"create_betaq_main_countries_done"*
  - Set global flag *"create_main_countries_done"*
  - **If the following is true:**
    - Sth Mirror Maps: **yes**
  - **Then do:**
    - Trigger event [STH_MirrorUniverse_event.999](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md)
  - **For every country:**
    - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Triggers events

- [`STH_MirrorUniverse_event.999`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md)
- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`)

### Flags set

`create_betaq_main_countries_done`, `create_main_countries_done`

## Option 7 of 12: Add the Gamma Quadrant Powers.

Button text key: `sth_start.1006.c`

**Tooltip:** *Add all appropriate Gamma Quadrant Major Powers.* (key `sth_start.1006.c.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"create_gammaq_main_countries_done"* is set

### Shows if

The option is only shown if:

- Sth Lore Maps: OR Sth Size Galaxy Maps: OR Sth Gamma Maps: OR Sth Mirror Maps: OR Sth Botf Maps:

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_start.1006](https://www.stnewhorizons.org/ai/events/sth_start.1006.md)
- ***Behind the scenes:***
  - Create Gammaq Main Countries: **yes**
  - Set global flag *"create_gammaq_main_countries_done"*
  - Set global flag *"create_main_countries_done"*
  - **If the following is true:**
    - Sth Mirror Maps: **yes**
  - **Then do:**
    - Trigger event [STH_MirrorUniverse_event.999](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md)
  - **For every country:**
    - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Triggers events

- [`STH_MirrorUniverse_event.999`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md)
- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`)

### Flags set

`create_gammaq_main_countries_done`, `create_main_countries_done`

## Option 8 of 12: Add the Delta Quadrant Powers.

Button text key: `sth_start.1006.d`

**Tooltip:** *Add all appropriate Delta Quadrant Major Powers.* (key `sth_start.1006.d.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"create_deltaq_main_countries_done"* is set

### Shows if

The option is only shown if:

- Sth Lore Maps: OR Sth Size Galaxy Maps: OR Sth Delta Maps: OR Sth Mirror Maps: OR Sth Botf Maps:

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_start.1006](https://www.stnewhorizons.org/ai/events/sth_start.1006.md)
- ***Behind the scenes:***
  - Create Deltaq Main Countries: **yes**
  - Set global flag *"create_deltaq_main_countries_done"*
  - Set global flag *"create_main_countries_done"*
  - **If the following is true:**
    - Sth Mirror Maps: **yes**
  - **Then do:**
    - Trigger event [STH_MirrorUniverse_event.999](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md)
  - **For every country:**
    - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Triggers events

- [`STH_MirrorUniverse_event.999`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md)
- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`)

### Flags set

`create_deltaq_main_countries_done`, `create_main_countries_done`

## Option 9 of 12: Manually add major Empires and Factions.

Button text key: `sth_start.1006.h`

**Tooltip:** *Manually decide which minor empires to add to your game.* (key `sth_start.1005.d.tooltip`)

### Shows if

The option is only shown if:

- Sth Random Maps: **no**
- Has Tng Era Scenario: **no**

### Effects

- Trigger event [sth_setup.5](https://www.stnewhorizons.org/ai/events/sth_setup.5.md)

### Triggers events

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`)

## Option 10 of 12: Progress to Minor Countries.

Button text key: `sth_start.1006.e`

### Requires

The option can only be picked if:

- Global flag *"create_main_countries_done"* is set

### Shows if

The option is only shown if:

- Sth Random Maps: **no**

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_start.1005](https://www.stnewhorizons.org/ai/events/sth_start.1005.md)

### Triggers events

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)

## Option 11 of 12: Randomise Empires.

Button text key: `sth_start.1006.g`

### Shows if

The option is only shown if:

- Sth Random Maps: **yes**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create All Main Countries: **yes**
  - Set global flag *"create_main_countries_done"*
  - Set global flag *"create_betaq_main_countries_done"*
  - Set global flag *"create_alphaq_main_countries_done"*
  - Set global flag *"create_gammaq_main_countries_done"*
  - Set global flag *"create_deltaq_main_countries_done"*
  - Set global flag *"sth_normal_survey_slowdown_on"*
  - **For every country:**
    - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
    - Apply modifier **"Realistic Expansion Random Maps"** for -1 days
    - Remove country flag *"sth_medium_country"*
    - Remove country flag *"sth_minor_country"*
    - Remove country flag *"significant_power"*
    - Set country flag *"major_faction"*
    - Force Remove Civic: Domestic Focus
  - Trigger event [sth_start.1005](https://www.stnewhorizons.org/ai/events/sth_start.1005.md)

### Triggers events

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)

### Flags set

`create_alphaq_main_countries_done`, `create_betaq_main_countries_done`, `create_deltaq_main_countries_done`, `create_gammaq_main_countries_done`, `create_main_countries_done`, `major_faction`, `sth_normal_survey_slowdown_on`

## Option 12 of 12: I'm playing Multiplayer.

Button text key: `sth_start.1006.mult`

**Tooltip:** *Select this option if you are playing multiplayer and the host or another player is selecting the player conditions and you don't want to duplicate them.* (key `sth_start.1006.mult.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **yes**

### Effects

- Trigger event [sth_start.1005](https://www.stnewhorizons.org/ai/events/sth_start.1005.md)

### Triggers events

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"q_start_dummy"* is set
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"the_q"* is set
      - **Kill leader:**
        - Show Notification: **no**
    - Remove country flag *"q_start_dummy"*
- Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_press_begin`

## Triggered By (2)

Events that fire this event:

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`) - via option 5 "Return to previous screen."
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`) - via option 5 "Add the Alpha Quadrant Powers.", option 6 "Add the Beta Quadrant Powers.", option 7 "Add the Gamma Quadrant Powers.", option 8 "Add the Delta Quadrant Powers."

## Triggers (6)

Events this event fires:

- [`STH_MirrorUniverse_event.999`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md) - from option 5, option 6, option 7, option 8
- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`) - from option 9
- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 11
- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - from option 1, option 4, option 10, option 11, option 12
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`) - from option 5, option 6, option 7, option 8
- [`sth_tng_tech.1`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.1.md) - from option 2, option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- depth 3: [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`) <- **this event**

## Flags set by this event

`create_alphaq_main_countries_done`, `create_betaq_main_countries_done`, `create_deltaq_main_countries_done`, `create_gammaq_main_countries_done`, `create_main_countries_done`, `fixPortrait`, `major_faction`, `q_start_dummy`, `sth_normal_survey_slowdown_on`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
