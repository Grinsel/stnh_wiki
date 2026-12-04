# Galaxy Creation - Minor Empires

- **Type:** Event
- **ID:** `sth_start.1005`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1005](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** Galaxy Creation - Minor Empires (text key `sth_start.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The galaxy is full of tiny empires, doing their tiny empire things, all of which are far beneath the Q, but the more empires the more we get to meddle... what fun!

From this screen you can define how many Star Trek minors and Warp Capable species you would like to have in this playthrough.

The empires available depend on the map you have selected and remember if you try to create all minors at once, it will take time to process, if your setup can't handle it, load them one at a time.

Now don't forget the powers of the Q are almighty and once an empire has been created it cannot be undone! Now go enjoy!

**Condition** (this text is used if):

- Is Tng Era: **no**

## Description variant 2 of 2

You are almost there! You now need to set the tech level of the Minor Races...

Dev Note: Adding the TNG era technologies is a resource-intensive activity and can take between 2-5mins to complete, during which time the game may freeze, let it complete and it will.

**Condition** (this text is used if):

- Is Tng Era: **yes**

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

1. Create all Minors and Warp-Capables.
2. Create all Minors and Warp-Capables.
3. Create recommended Minors and Warp-Capables.
4. Create all Minors and Warp-Capables.
5. Create all Minors and Warp-Capables.
6. Randomise Minors and Warp-Capables.
7. Multiplayer Special (Host Only).
8. Create Quadrant Specific minors and Warp-Capables.
9. Manually add major Empires and Factions.
10. Continue without adding Empires.
11. I'm playing Multiplayer.
12. Continue without adding Empires.

## Option 1 of 12: Create all Minors and Warp-Capables.

Button text key: `sth_start.1005.a`

**Tooltip:** *This option creates all available minor races depending on whether their homeworld spawned as part of the map size option you selected. Warning! This option is intensive and will take some time to complete as it creates all the minor empires.* (key `sth_start.1005.a.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- Sth Lore Maps: **yes**
- Has Tng Era Scenario: **no**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create All Minor Countries: **yes**

## Option 2 of 12: Create all Minors and Warp-Capables.

Button text key: `sth_start.1005.a`

**Tooltip:** *This option creates all available minor races depending on whether their homeworld spawned as part of the map size option you selected. Warning! This option is intensive and will take some time to complete as it creates all the minor empires.* (key `sth_start.1005.a.tooltip`)

### Shows if

The option is only shown if:

- Sth Size Galaxy Maps: OR Sth Botf Maps:
- Has Tng Era Scenario: **no**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create Default Minor Countries: **yes**

## Option 3 of 12: Create recommended Minors and Warp-Capables.

Button text key: `sth_start.1005.default`

**Tooltip:** *This option will add all the applicable TNG era Minor Empires and convert them to the TNG era. Dev Note: This is an intensive action and could take up to 5 minutes to complete, at this point, it may appear to have hung... allow the process to complete and the next screen will appear.* (key `sth_start.1005.tng.tooltip`)

### Shows if

The option is only shown if:

- Has Tng Era Scenario: **yes**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create Tng Minor Countries: **yes**
  - Trigger event [sth_tng_tech.3](https://www.stnewhorizons.org/ai/events/sth_tng_tech.3.md)
- Trigger event [STH_tng.1](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- Trigger event [STH_tng.9](https://www.stnewhorizons.org/ai/events/STH_tng.9.md) after 31 days
- Trigger event [STH_tng.10](https://www.stnewhorizons.org/ai/events/STH_tng.10.md) after 15 days
- Trigger event [STH_tng.11](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) after 3 days
- **If the following is true:**
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is AI-controlled
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_tng.27](https://www.stnewhorizons.org/ai/events/STH_tng.27.md) after 1 days

### Triggers events

- [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- [`STH_tng.9`](https://www.stnewhorizons.org/ai/events/STH_tng.9.md)
- [`STH_tng.10`](https://www.stnewhorizons.org/ai/events/STH_tng.10.md)
- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- [`STH_tng.27`](https://www.stnewhorizons.org/ai/events/STH_tng.27.md)
- [`sth_tng_tech.3`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.3.md)

## Option 4 of 12: Create all Minors and Warp-Capables.

Button text key: `sth_start.1005.a`

**Tooltip:** *This option creates all available minor races depending on whether their homeworld spawned as part of the map size option you selected. Warning! This option is intensive and will take some time to complete as it creates all the minor empires.* (key `sth_start.1005.a.tooltip`)

### Shows if

The option is only shown if:

- Has Tng Era Lore Scenario: **yes**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create All Minor Countries: **yes**
  - Trigger event [sth_tng_tech.3](https://www.stnewhorizons.org/ai/events/sth_tng_tech.3.md)
- Trigger event [STH_tng.1](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- Trigger event [STH_tng.9](https://www.stnewhorizons.org/ai/events/STH_tng.9.md) after 31 days
- Trigger event [STH_tng.10](https://www.stnewhorizons.org/ai/events/STH_tng.10.md) after 15 days
- Trigger event [STH_tng.11](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) after 3 days
- **If the following is true:**
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is AI-controlled
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_tng.27](https://www.stnewhorizons.org/ai/events/STH_tng.27.md) after 1 days

### Triggers events

- [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- [`STH_tng.9`](https://www.stnewhorizons.org/ai/events/STH_tng.9.md)
- [`STH_tng.10`](https://www.stnewhorizons.org/ai/events/STH_tng.10.md)
- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- [`STH_tng.27`](https://www.stnewhorizons.org/ai/events/STH_tng.27.md)
- [`sth_tng_tech.3`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.3.md)

## Option 5 of 12: Create all Minors and Warp-Capables.

Button text key: `sth_start.1005.a`

**Tooltip:** *This option creates all available minor races depending on whether their homeworld spawned as part of the map size option you selected. Warning! This option is intensive and will take some time to complete as it creates all the minor empires.* (key `sth_start.1005.a.tooltip`)

### Shows if

The option is only shown if:

- Has Tng Era Mirror Scenario: **yes**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create All Minor Tng Countries: **yes**
  - Trigger event [sth_tng_tech.3](https://www.stnewhorizons.org/ai/events/sth_tng_tech.3.md)
- Trigger event [STH_tng_mu.12](https://www.stnewhorizons.org/ai/events/STH_tng_mu.12.md)
- Trigger event [STH_tng_mu.13](https://www.stnewhorizons.org/ai/events/STH_tng_mu.13.md) after 15 days
- Trigger event [STH_tng_mu.11](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md) after 3 days
- Set Tng Mu Era Contacts: **yes**

### Triggers events

- [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- [`STH_tng_mu.12`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.12.md)
- [`STH_tng_mu.13`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.13.md)
- [`sth_tng_tech.3`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.3.md)

## Option 6 of 12: Randomise Minors and Warp-Capables.

Button text key: `sth_start.1005.b`

**Tooltip:** *The combination of minor/warp-capable races will be selected from those available at random.* (key `sth_start.1005.b.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- Has Tng Era Scenario: **no**
- Sth Size Galaxy Maps: OR Sth Botf Maps:

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Create Random 1 Countries: **yes**
    - **20:**
      - Create Random 2 Countries: **yes**
    - **20:**
      - Create Random 3 Countries: **yes**
    - **20:**
      - Create Random 4 Countries: **yes**
    - **20:**
      - Create Random 5 Countries: **yes**

## Option 7 of 12: Multiplayer Special (Host Only).

Button text key: `sth_start.1005.mult`

**Tooltip:** *Creates a random selection of minors, which is less taxing on the multiplayer setup. It should only be selected by one player.* (key `sth_start.1005.mult.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **yes**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Create Random 1 Countries: **yes**
    - **20:**
      - Create Random 2 Countries: **yes**
    - **20:**
      - Create Random 3 Countries: **yes**
    - **20:**
      - Create Random 4 Countries: **yes**
    - **20:**
      - Create Random 5 Countries: **yes**

## Option 8 of 12: Create Quadrant Specific minors and Warp-Capables.

Button text key: `sth_start.1005.c`

**Tooltip:** *Automatically selects the empires appropriate to the quadrant map size you have selected.* (key `sth_start.1005.c.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- Sth Quadrant Maps: **yes**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create Alphabeta Countries: **yes**

## Option 9 of 12: Manually add major Empires and Factions.

Button text key: `sth_start.1006.h`

**Tooltip:** *Manually decide which minor empires to add to your game.* (key `sth_start.1005.d.tooltip`)

### Shows if

The option is only shown if:

- Sth Random Maps: **no**
- Has Tng Era Scenario: **no**

### Effects

- Trigger event [sth_setup.1](https://www.stnewhorizons.org/ai/events/sth_setup.1.md)

### Triggers events

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`)

## Option 10 of 12: Continue without adding Empires.

Button text key: `sth_start.1005.e`

**Tooltip:** *Moves onto the next screen. Warning: Once selected you cannot come back and add more empires.* (key `sth_start.1005.e.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- Sth Random Maps: **no**
- Has Tng Era Scenario: **no**

### Effects

- Custom Gui: STH Green Option

## Option 11 of 12: I'm playing Multiplayer.

Button text key: `sth_start.1006.mult`

**Tooltip:** *Select this option if you are playing multiplayer and the host or another player is selecting the player conditions and you don't want to duplicate them.* (key `sth_start.1006.mult.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **yes**

### Effects

- Trigger event [sth_start.10017](https://www.stnewhorizons.org/ai/events/sth_start.10017.md)

### Triggers events

- [`sth_start.10017`](https://www.stnewhorizons.org/ai/events/sth_start.10017.md)

## Option 12 of 12: Continue without adding Empires.

Button text key: `sth_start.1005.e`

**Tooltip:** *Moves onto the next screen. Warning: Once selected you cannot come back and add more empires.* (key `sth_start.1005.e.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- Sth Random Maps: **yes**

### Effects

- Custom Gui: STH Green Option
- Create All Main Countries: **yes**
- Set global flag *"create_main_countries_done"*
- Set global flag *"create_betaq_main_countries_done"*
- Set global flag *"create_alphaq_main_countries_done"*
- Set global flag *"create_gammaq_main_countries_done"*
- Set global flag *"create_deltaq_main_countries_done"*
- Set global flag *"sth_normal_survey_slowdown_on"*
- **For every country:**
  - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md) after 2 days
  - Apply modifier **"Realistic Expansion Random Maps"** for -1 days
  - Remove country flag *"sth_medium_country"*
  - Remove country flag *"sth_minor_country"*
  - Remove country flag *"significant_power"*
  - Set country flag *"major_faction"*
  - Force Remove Civic: Domestic Focus
- Trigger event [sth_pulse.400](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md)

### Triggers events

- [`sth_pulse.400`](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md)
- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Flags set

`create_alphaq_main_countries_done`, `create_betaq_main_countries_done`, `create_deltaq_main_countries_done`, `create_gammaq_main_countries_done`, `create_main_countries_done`, `major_faction`, `sth_normal_survey_slowdown_on`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"q_start_dummy"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"the_q"* is set
    - **Kill leader:**
      - Show Notification: **no**
  - Remove country flag *"q_start_dummy"*
- Trigger event [STH_fix.229](https://www.stnewhorizons.org/ai/events/STH_fix.229.md) after 3 days

## Triggered By (4)

Events that fire this event:

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`) - via option 4 "Return to previous screen."
- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`) - via option 1 "Continue Setup."
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`) - via option 1 "Create all major countries.", option 4 "Create all major countries.", option 10 "Progress to Minor Countries.", option 11 "Randomise Empires.", option 12 "I'm playing Multiplayer."
- [`sth_tng_tech.2`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.2.md) - via its own effects (not a specific option)

## Triggers (14)

Events this event fires:

- [`STH_fix.229`](https://www.stnewhorizons.org/ai/events/STH_fix.229.md) - from the event's own effects (not a specific option)
- [`sth_pulse.400`](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md) - from option 12
- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`) - from option 9
- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md) - from option 12
- [`sth_start.10017`](https://www.stnewhorizons.org/ai/events/sth_start.10017.md) - from option 11
- [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md) - from option 3, option 4
- [`STH_tng.9`](https://www.stnewhorizons.org/ai/events/STH_tng.9.md) - from option 3, option 4
- [`STH_tng.10`](https://www.stnewhorizons.org/ai/events/STH_tng.10.md) - from option 3, option 4
- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) - from option 3, option 4
- [`STH_tng.27`](https://www.stnewhorizons.org/ai/events/STH_tng.27.md) - from option 3, option 4
- [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md) - from option 5
- [`STH_tng_mu.12`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.12.md) - from option 5
- [`STH_tng_mu.13`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.13.md) - from option 5
- [`sth_tng_tech.3`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.3.md) - from option 3, option 4, option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) <- **this event**

## Flags set by this event

`create_alphaq_main_countries_done`, `create_betaq_main_countries_done`, `create_deltaq_main_countries_done`, `create_gammaq_main_countries_done`, `create_main_countries_done`, `fixPortrait`, `major_faction`, `q_start_dummy`, `sth_normal_survey_slowdown_on`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
