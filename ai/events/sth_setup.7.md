# Empires of the Gamma Quadrant

- **Type:** Event
- **ID:** `sth_setup.7`
- **Listed in:** [Events > sth_setup](https://www.stnewhorizons.org/ai/events/groups/sth-setup.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.7](https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_setup` (faction: generic, category: misc, 7 events)
- **Title:** Empires of the Gamma Quadrant (text key `sth_setup.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start_setup.txt`

## Description

Please select which empires from the Gamma Quadrant that you would like to manually add to the playthrough. Remember that the Major powers are automatically included in each map.

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
  - Set country flag *"q_start_dummy"*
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

1. Return to previous screen.
2. Argrathian Commonwealth.
3. Dosi.
4. Karemma.
5. Nyberrite Alliance.
6. Oschean and Tosk.
7. Paradan Commonwealth.
8. Rakhari.
9. T'Rogoran and Skrreeans.
10. Wadi.
11. Yaderans.

## Option 1 of 11: Return to previous screen.

Button text key: `sth_setup.1.d`

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_setup.5](https://www.stnewhorizons.org/ai/events/sth_setup.5.md)

### Triggers events

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`)

## Option 2 of 11: Argrathian Commonwealth.

Button text key: `sth_setup.7.arg`

**Tooltip:** *Appeared in DS9 episode 'Hard Time' and inflicted another punish O'Brien episode!* (key `sth_setup.7.arg.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"argrathian_commonwealth_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Argratha

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Appeared in DS9 episode 'Hard Time' and inflicted another punish O'Brien episode!
- ***Behind the scenes:***
  - Create Argrathian Commonwealth: **yes**
- Set global flag *"argrathian_commonwealth_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`argrathian_commonwealth_started`, `set_any_major_manually`

## Option 3 of 11: Dosi.

Button text key: `sth_setup.7.dos`

### Requires

The option can only be picked if:

- **Not:** Global flag *"dosi_confederacy_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Dosa

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Dosi are a humanoid civilisation native to a world in the Gamma Quadrant. The Dosi place great importance on business and are extremely aggressive negotiators.
- ***Behind the scenes:***
  - Create Dosi Confederacy: **yes**
- Set global flag *"dosi_confederacy_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`dosi_confederacy_started`, `set_any_major_manually`

## Option 4 of 11: Karemma.

Button text key: `sth_setup.7.kar`

**Tooltip:** *Appearing as one of the friendlier members of the Dominion and then again in Lower Decks.* (key `sth_setup.7.kar.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"karemman_foundation_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Karemma

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Appearing as one of the friendlier members of the Dominion and then again in Lower Decks.
- ***Behind the scenes:***
  - Create Karemman Foundation: **yes**
- Set global flag *"karemman_foundation_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`karemman_foundation_started`, `set_any_major_manually`

## Option 5 of 11: Nyberrite Alliance.

Button text key: `sth_setup.7.nyb`

**Tooltip:** *Not much is known about the Nyberrite Alliance, except a brief mention in the fantastic episode of DS9 'The Way of the Warrior'.* (key `sth_setup.7.nyb.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"nyberrite_alliance_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Nyberon

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Not much is known about the Nyberrite Alliance, except a brief mention in the fantastic episode of DS9 'The Way of the Warrior'.
- ***Behind the scenes:***
  - Create Nyberrite Alliance: **yes**
- Set global flag *"nyberrite_alliance_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`nyberrite_alliance_started`, `set_any_major_manually`

## Option 6 of 11: Oschean and Tosk.

Button text key: `sth_setup.7.os`

**Tooltip:** *One of the 1st species from the Gamma Quadrant seen in the 6th episode of DS9 'Captive Pursuit'.* (key `sth_setup.7.os.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"oschean_hunters_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Makor

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** One of the 1st species from the Gamma Quadrant seen in the 6th episode of DS9 'Captive Pursuit'.
- ***Behind the scenes:***
  - Create Oschean Hunters: **yes**
- Set global flag *"oschean_hunters_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`oschean_hunters_started`, `set_any_major_manually`

## Option 7 of 11: Paradan Commonwealth.

Button text key: `sth_setup.7.pa`

**Tooltip:** *Debuted in an DS9 episode called 'Whispers' and then appeared as background species throughout the rest of the series.* (key `sth_setup.7.pa.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"paradan_commonwealth_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Parada Iv

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Debuted in an DS9 episode called 'Whispers' and then appeared as background species throughout the rest of the series.
- ***Behind the scenes:***
  - Create Paradan Commonwealth: **yes**
- Set global flag *"paradan_commonwealth_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`paradan_commonwealth_started`, `set_any_major_manually`

## Option 8 of 11: Rakhari.

Button text key: `sth_setup.7.rak`

**Tooltip:** *Not much is known about the Rakhari except they believe the Changelings are a myth... so not the brightest.* (key `sth_setup.7.rak.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"rakharian_free_states_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Rakhar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Not much is known about the Rakhari except they believe the Changelings are a myth... so not the brightest.
- ***Behind the scenes:***
  - Create Rakharian Free States: **yes**
- Set global flag *"rakharian_free_states_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`rakharian_free_states_started`, `set_any_major_manually`

## Option 9 of 11: T'Rogoran and Skrreeans.

Button text key: `sth_setup.7.tro`

**Tooltip:** *During the 16th century, the T'Rogoran conquered a race of farmers known as the Skrreeans.* (key `sth_setup.7.tro.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"trogoran_empire_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Trogoron Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** During the 16th century, the T'Rogoran conquered a race of farmers known as the Skrreeans.
- ***Behind the scenes:***
  - Create Trogoran Empire: **yes**
  - Create Skrreean Republic: **yes**
- Set global flag *"trogoran_empire_started"*
- Set global flag *"skrreean_republic_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `skrreean_republic_started`, `trogoran_empire_started`

## Option 10 of 11: Wadi.

Button text key: `sth_setup.7.wad`

**Tooltip:** *Allamaraine, count to four, Allamaraine, then three more... We'll say no more!* (key `sth_setup.7.wad.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"wadi_emirates_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Tomerela

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Allamaraine, count to four, Allamaraine, then three more... We'll say no more!
- ***Behind the scenes:***
  - Create Wadi Emirates: **yes**
- Set global flag *"wadi_emirates_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `wadi_emirates_started`

## Option 11 of 11: Yaderans.

Button text key: `sth_setup.7.yad`

**Tooltip:** *Another victim of the Dominion from the Gamma Quadrant, seen in DS9 'Shadowplay'.* (key `sth_setup.7.yad.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"yaderan_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Yadera

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Another victim of the Dominion from the Gamma Quadrant, seen in DS9 'Shadowplay'.
- ***Behind the scenes:***
  - Create Yaderan Republic: **yes**
- Set global flag *"yaderan_republic_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `yaderan_republic_started`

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

## Triggered By (1)

Events that fire this event:

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`) - via option 3 "Add Gamma Empires."

## Triggers (1)

Events this event fires:

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`)
- depth 4: [Empires of the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/sth_setup.7.md) (`sth_setup.7`) <- **this event**

## Flags set by this event

`argrathian_commonwealth_started`, `dosi_confederacy_started`, `fixPortrait`, `karemman_foundation_started`, `nyberrite_alliance_started`, `oschean_hunters_started`, `paradan_commonwealth_started`, `q_start_dummy`, `rakharian_free_states_started`, `set_any_major_manually`, `skrreean_republic_started`, `the_q`, `trogoran_empire_started`, `wadi_emirates_started`, `yaderan_republic_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
