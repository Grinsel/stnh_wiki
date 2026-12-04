# Good. Let them keep watching the wrong stars.

- **Type:** Event
- **ID:** `sth_start.50`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.50](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** Good. Let them keep watching the wrong stars. (text key `sth_start.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start.txt`

## Description

The multiverse and timeline is constantly in flux. Please select your choice for the amount of Empires on the main map before gameplay begins in earnest. This will allow you to tune your experience and performance further.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Sth Mirror Maps: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.50"*
- **For every country:**
  - **Where:**
    - Is player-controlled
    - Has civic **Domestic Focus**
  - Force Remove Civic: Domestic Focus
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

## Options (11)

1. Randomise Empires.
2. (Recommended) Default Play with all selected Empires.
3. I'm playing Multiplayer.
4. (Developer Chosen) Reduce Main Empires to ~25%.
5. (Developer Chosen) Reduce Main Empires to ~50%.
6. (Developer Chosen) Reduce Main Empires to ~75%.
7. (Randomly Chosen) Reduce Main Empires to ~25%.
8. (Randomly Chosen) Reduce Main Empires to ~50%.
9. (Randomly Chosen) Reduce Main Empires to ~75%.
10. Convert all Minors Empires to Static Empires.
11. (Randomly Convert:) Minor Empires to Static Empires.

## Option 1 of 11: Randomise Empires.

Button text key: `sth_start.50.k`

**Tooltip:** *Special Blend of random major, medium and minor empires in random map positions.* (key `sth_start.50.k.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- Country flag *"playing_random"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_pulse.400](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md)

### Triggers events

- [`sth_pulse.400`](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md)

## Option 2 of 11: (Recommended) Default Play with all selected Empires.

Button text key: `sth_start.50.a`

**Tooltip:** *This is the default galaxy, containing every single major species and the minor species you have previously selected. Minor races are randomised on game start and will not expand. This is considered the Default STNH experience.* (key `sth_start.50.a.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Country flag *"playing_random"* is set

## Option 3 of 11: I'm playing Multiplayer.

Button text key: `sth_start.1006.mult`

### Shows if

The option is only shown if:

- Is Multiplayer: **yes**

## Option 4 of 11: (Developer Chosen) Reduce Main Empires to ~25%.

Button text key: `sth_start.50.b`

**Tooltip:** *This form of the galaxy contains ~25% of the regular empires, chosen by the developers and the minor empires previously selected. This is the most optimal in terms of performance.* (key `sth_start.50.b.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Country flag *"playing_random"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.70](https://www.stnewhorizons.org/ai/events/sth_start.70.md)

### Triggers events

- [`sth_start.70`](https://www.stnewhorizons.org/ai/events/sth_start.70.md)

## Option 5 of 11: (Developer Chosen) Reduce Main Empires to ~50%.

Button text key: `sth_start.50.c`

**Tooltip:** *This form of the galaxy contains ~50% of the regular empires, chosen by the developers and the minor empires selected in the previous screens.* (key `sth_start.50.c.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Country flag *"playing_random"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.71](https://www.stnewhorizons.org/ai/events/sth_start.71.md)

### Triggers events

- [`sth_start.71`](https://www.stnewhorizons.org/ai/events/sth_start.71.md)

## Option 6 of 11: (Developer Chosen) Reduce Main Empires to ~75%.

Button text key: `sth_start.50.d`

**Tooltip:** *This form of the galaxy contains ~75% of the regular empires, chosen by the developers and the minor empires selected in the previous screens.* (key `sth_start.50.d.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Country flag *"playing_random"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.72](https://www.stnewhorizons.org/ai/events/sth_start.72.md)

### Triggers events

- [`sth_start.72`](https://www.stnewhorizons.org/ai/events/sth_start.72.md)

## Option 7 of 11: (Randomly Chosen) Reduce Main Empires to ~25%.

Button text key: `sth_start.50.f`

**Tooltip:** *This form of the galaxy contains ~25% of the regular empires, chosen randomly. Some minor empires will randomly be assigned major status or primitive status for randomisation.* (key `sth_start.50.f.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Country flag *"playing_random"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.74](https://www.stnewhorizons.org/ai/events/sth_start.74.md)

### Triggers events

- [`sth_start.74`](https://www.stnewhorizons.org/ai/events/sth_start.74.md)

## Option 8 of 11: (Randomly Chosen) Reduce Main Empires to ~50%.

Button text key: `sth_start.50.g`

**Tooltip:** *This form of the galaxy contains ~50% of the regular empires, chosen randomly. Some minor empires will randomly be assigned major status or primitive status for randomisation.* (key `sth_start.50.g.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Country flag *"playing_random"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.75](https://www.stnewhorizons.org/ai/events/sth_start.75.md)

### Triggers events

- [`sth_start.75`](https://www.stnewhorizons.org/ai/events/sth_start.75.md)

## Option 9 of 11: (Randomly Chosen) Reduce Main Empires to ~75%.

Button text key: `sth_start.50.h`

**Tooltip:** *This form of the galaxy contains ~75% of the regular empires, chosen randomly. Some minor empires will randomly be assigned major status or primitive status for randomisation.* (key `sth_start.50.h.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Country flag *"playing_random"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.76](https://www.stnewhorizons.org/ai/events/sth_start.76.md)

### Triggers events

- [`sth_start.76`](https://www.stnewhorizons.org/ai/events/sth_start.76.md)

## Option 10 of 11: Convert all Minors Empires to Static Empires.

Button text key: `sth_start.50.j`

**Tooltip:** *A Beta Trial set up, which converts all selected Empires to Static, which means they will not expand.* (key `sth_start.50.j.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Country flag *"playing_random"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.78](https://www.stnewhorizons.org/ai/events/sth_start.78.md)

### Triggers events

- [`sth_start.78`](https://www.stnewhorizons.org/ai/events/sth_start.78.md)

## Option 11 of 11: (Randomly Convert:) Minor Empires to Static Empires.

Button text key: `sth_start.50.e`

**Tooltip:** *This form of the galaxy is a special version created for running a full galaxy with only major empires capable of expanding. It has every single selected race but randomly reduces all selected minor races to static non-expanding empires only.* (key `sth_start.50.e.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Country flag *"playing_random"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.73](https://www.stnewhorizons.org/ai/events/sth_start.73.md)

### Triggers events

- [`sth_start.73`](https://www.stnewhorizons.org/ai/events/sth_start.73.md)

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

## Triggered By (1)

Events that fire this event:

- [Start Conditions](https://www.stnewhorizons.org/ai/events/sth_start.77.md) (`sth_start.77`) - via option 6 "Return to previous screen."

## Triggers (9)

Events this event fires:

- [`sth_pulse.400`](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md) - from option 1
- [`sth_start.70`](https://www.stnewhorizons.org/ai/events/sth_start.70.md) - from option 4
- [`sth_start.71`](https://www.stnewhorizons.org/ai/events/sth_start.71.md) - from option 5
- [`sth_start.72`](https://www.stnewhorizons.org/ai/events/sth_start.72.md) - from option 6
- [`sth_start.73`](https://www.stnewhorizons.org/ai/events/sth_start.73.md) - from option 11
- [`sth_start.74`](https://www.stnewhorizons.org/ai/events/sth_start.74.md) - from option 7
- [`sth_start.75`](https://www.stnewhorizons.org/ai/events/sth_start.75.md) - from option 8
- [`sth_start.76`](https://www.stnewhorizons.org/ai/events/sth_start.76.md) - from option 9
- [`sth_start.78`](https://www.stnewhorizons.org/ai/events/sth_start.78.md) - from option 10

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`sth_pulse.400`](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md)
- depth 4: [Good. Let them keep watching the wrong stars.](https://www.stnewhorizons.org/ai/events/sth_start.50.md) (`sth_start.50`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
