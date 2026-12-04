# The Q Continuum

- **Type:** Event
- **ID:** `sth_start.1001`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1001](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** The Q Continuum (text key `sth_start.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start.txt`

## Description

Ah greeting mon capitaine! Yes it's your benevolent supreme STNH overlord Q here, I see you are gearing up for another game of ST: New Horizons, before you do we must set up your galaxy with a click of my finger.

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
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

## Options (38)

1. Start Game.
2. Hybrid Voth Start.
3. Challenge Mode - OFF.
4. Challenge Mode - ON.
5. Tech Slow down Mode - OFF.
6. Tech Slow down Mode - ON.
7. STNH No Crisis Mode - OFF.
8. STNH No Crisis Mode - ON.
9. Sandbox Mode - OFF.
10. Sandbox Mode - ON.
11. Canon Wars Mode - OFF.
12. Canon Wars Mode - ON.
13. Canon Mode - OFF.
14. Canon Mode - ON.
15. Quadrant Contact Isolation - OFF.
16. Quadrant Contact Isolation - ON.
17. Increased Minor to Major Promotions - ON.
18. Increased Minor to Major Promotions OFF.
19. AI UFP Formation Mode - OFF.
20. AI UFP Formation Mode - ON.
21. Realistic Map Expansion (beta) - OFF.
22. Realistic Map Expansion (beta) - ON.
23. Vanilla Survey Speed - OFF.
24. Vanilla Survey Speed - ON.
25. More Wars Mode - ON.
26. More Wars Mode - OFF.
27. Borg Sleep Cycle Mode - ON.
28. Borg Sleep Cycle Mode - OFF.
29. Storms Mode - ON.
30. Storms Mode - OFF.
31. Manage STNH Ethics and Pop Factions.
32. Naval Cap Penalty - ON.
33. Naval Cap Penalty - OFF.
34. Access the knowledge of the Q.
35. Remove the Borg.
36. Classic Birth of the Federation expansion - OFF
37. Classic Birth of the Federation expansion - ON
38. Unlock Pre-TNG Techs.

## Option 1 of 38: Start Game.

Button text key: `sth_start.1001.e`

**Tooltip:** *Begin the game with the current set up, any options not selected will automatically be switched off.* (key `sth_start.1001.e.tooltip`)

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_quadrant_isolation.8](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.8.md)
  - Trigger event [STH_quadrant_isolation.1](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.1.md) after 3 days
  - Trigger event [sth_start.114](https://www.stnewhorizons.org/ai/events/sth_start.114.md) after 200 days

### Triggers events

- [`STH_quadrant_isolation.1`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.1.md)
- [`STH_quadrant_isolation.8`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.8.md)
- [`sth_start.114`](https://www.stnewhorizons.org/ai/events/sth_start.114.md)

## Option 2 of 38: Hybrid Voth Start.

Button text key: `sth_start.1001.voth_hybrid`

**Tooltip:** *Convert the AI Voth homeworld start into a powerful hybrid Great Journey empire.Their City Ship will embark into a civilian Arkship, Nomads systems will be enabled, and the rest of the Voth infrastructure will remain in place.* (key `sth_start.1001.voth_hybrid.tooltip`)

### Shows if

The option is only shown if:

- Has Nomads Dlc: **yes**
- **Any one of:**
  - **For any country where:**
    - Country flag *"voth_theocracy"* is set
    - **Not:** Has origin **The Great Journey**
  - **Any Galaxy Planet:**
    - Planet flag *"voth_city_ship"* is set OR Has Carrier Flag: Voth City Ship
    - **Not:** The owner exists
- **None of the following:**
  - **For any country where:**
    - Country flag *"sth_voth_hybrid_conversion_done"* is set

### Effects

- Custom Gui: STH Red Option
- Trigger event [sth_voth_great_journey.19](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md)
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md)

## Option 3 of 38: Challenge Mode - OFF.

Button text key: `sth_start.1001.a`

**Tooltip:** *Challenge Mode. Available for players playing Grand Admiral artificially gives a boost to major empires to give the toughest STNH experience.* (key `sth_start.1001.a.tooltip`)

### Requires

The option can only be picked if:

- Is Difficulty: at least 5

### Shows if

The option is only shown if:

- Global flag *"sth_pulse.2_OFF"* is set

### Effects

- Custom Gui: STH Red Option
- Set country flag *"start_challenge_mode"*
- Trigger event [sth_start.100](https://www.stnewhorizons.org/ai/events/sth_start.100.md)

### Triggers events

- [An Extra Challenge](https://www.stnewhorizons.org/ai/events/sth_start.100.md) (`sth_start.100`)

### Flags set

`start_challenge_mode`

## Option 4 of 38: Challenge Mode - ON.

Button text key: `sth_start.1001.h`

**Tooltip:** *Challenge Mode. Available for players playing Grand Admiral artificially gives a boost to major empires to give the toughest STNH experience.* (key `sth_start.1001.a.tooltip`)

### Requires

The option can only be picked if:

- Is Difficulty: at least 5

### Shows if

The option is only shown if:

- Global flag *"sth_pulse.2_ON"* is set

### Effects

- Custom Gui: STH Green Option
- Set country flag *"start_challenge_mode"*
- Trigger event [sth_start.100](https://www.stnewhorizons.org/ai/events/sth_start.100.md)

### Triggers events

- [An Extra Challenge](https://www.stnewhorizons.org/ai/events/sth_start.100.md) (`sth_start.100`)

### Flags set

`start_challenge_mode`

## Option 5 of 38: Tech Slow down Mode - OFF.

Button text key: `sth_start.1001.b`

**Tooltip:** *Apply a scaling modifier to each empire slowing down technology progression.* (key `sth_start.1001.b.tooltip`)

### Shows if

The option is only shown if:

- Global flag *"sth_tech_slowdown_off"* is set

### Effects

- Custom Gui: STH Red Option
- Set country flag *"start_tech_slowdown"*
- Trigger event [sth_start.110](https://www.stnewhorizons.org/ai/events/sth_start.110.md)

### Triggers events

- [The Great Technology Race (beta)](https://www.stnewhorizons.org/ai/events/sth_start.110.md) (`sth_start.110`)

### Flags set

`start_tech_slowdown`

## Option 6 of 38: Tech Slow down Mode - ON.

Button text key: `sth_start.1001.i`

**Tooltip:** *Apply a scaling modifier to each empire slowing down technology progression.* (key `sth_start.1001.b.tooltip`)

### Shows if

The option is only shown if:

- Global flag *"sth_tech_slowdown_on"* is set

### Effects

- Custom Gui: STH Green Option
- Set country flag *"start_tech_slowdown"*
- Trigger event [sth_start.110](https://www.stnewhorizons.org/ai/events/sth_start.110.md)

### Triggers events

- [The Great Technology Race (beta)](https://www.stnewhorizons.org/ai/events/sth_start.110.md) (`sth_start.110`)

### Flags set

`start_tech_slowdown`

## Option 7 of 38: STNH No Crisis Mode - OFF.

Button text key: `sth_start.1001.crisis2`

**Tooltip:** *All STNH Crises will have the normal random chance of spawning. Including - The Dominion War, Iconian War, Andromedan Invasion, Borg Crisis & Romulan Supernova.* (key `sth_start.1001.crisis1.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"stnh_no_crisis_mode"* is set

### Effects

- Custom Gui: STH Green Option
- Set global flag *"stnh_no_crisis_mode"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`stnh_no_crisis_mode`

## Option 8 of 38: STNH No Crisis Mode - ON.

Button text key: `sth_start.1001.crisis1`

**Tooltip:** *All STNH crises have been disabled and will not spawn. Including - The Dominion War, Iconian War, Andromedan Invasion, Borg Crisis & Romulan Supernova.* (key `sth_start.1001.crisis2.tooltip`)

### Shows if

The option is only shown if:

- Global flag *"stnh_no_crisis_mode"* is set

### Effects

- Custom Gui: STH Red Option
- Remove global flag *"stnh_no_crisis_mode"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 9 of 38: Sandbox Mode - OFF.

Button text key: `sth_start.1001.sb2`

**Tooltip:** *Enabling Sandbox Mode will prevent the vast majority of story-based events from firing, this includes Crisis events. Species Mechanics and crucial events such as UFP formation will still occur with the same chance as normal.* (key `sth_start.1001.sb1.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"stnh_no_events_mode"* is set

### Effects

- Custom Gui: STH Green Option
- Set global flag *"stnh_no_events_mode"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`stnh_no_events_mode`

## Option 10 of 38: Sandbox Mode - ON.

Button text key: `sth_start.1001.sb1`

**Tooltip:** *Disabling Sandbox Mode will allow all story events to fire as normal. Events are still subject to the usual RNG odds.* (key `sth_start.1001.sb2.tooltip`)

### Shows if

The option is only shown if:

- Global flag *"stnh_no_events_mode"* is set

### Effects

- Custom Gui: STH Red Option
- Remove global flag *"stnh_no_events_mode"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 11 of 38: Canon Wars Mode - OFF.

Button text key: `sth_start.1001.c`

**Tooltip:** *If you would like to experience a number of wars from the series, this is the mode for you.* (key `sth_start.1001.c.tooltip`)

### Shows if

The option is only shown if:

- Sth Random Maps: **no**
- Global flag *"galactic_war_NO"* is set

### Effects

- Custom Gui: STH Red Option
- Set country flag *"start_canon_wars"*
- Trigger event [STH_galactic_war.2](https://www.stnewhorizons.org/ai/events/STH_galactic_war.2.md)

### Triggers events

- [Galactic Wars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.2.md) (`STH_galactic_war.2`)

### Flags set

`start_canon_wars`

## Option 12 of 38: Canon Wars Mode - ON.

Button text key: `sth_start.1001.j`

**Tooltip:** *If you would like to experience a number of wars from the series, this is the mode for you.* (key `sth_start.1001.c.tooltip`)

### Shows if

The option is only shown if:

- Sth Random Maps: **no**
- Global flag *"galactic_war_YES"* is set

### Effects

- Custom Gui: STH Green Option
- Set country flag *"start_canon_wars"*
- Trigger event [STH_galactic_war.2](https://www.stnewhorizons.org/ai/events/STH_galactic_war.2.md)

### Triggers events

- [Galactic Wars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.2.md) (`STH_galactic_war.2`)

### Flags set

`start_canon_wars`

## Option 13 of 38: Canon Mode - OFF.

Button text key: `sth_start.1001.can2`

**Tooltip:** *Sets a modifier than heavily influences the AI to pick the canon decision if presented with the option. Note that scenarios still occur depending on the game state. Dev Note: This is WIP. Decisions will be added over time.* (key `sth_start.1001.can.tooltip`)

### Shows if

The option is only shown if:

- Sth Random Maps: **no**
- **Not:** Global flag *"STH_canon_mode_on"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"STH_canon_mode_on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_earth"* is set
      - **Not:** Country flag *"babel_conference_occurred"* is set
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - Trigger event [STH_babel.11](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) after 5400 days
    - **If the following is true:**
      - Is player-controlled
    - **Then do:**
      - Trigger event [STH_babel.1](https://www.stnewhorizons.org/ai/events/STH_babel.1.md) after 5400 days

### Triggers events

- [`STH_babel.1`](https://www.stnewhorizons.org/ai/events/STH_babel.1.md)
- [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`STH_canon_mode_on`

## Option 14 of 38: Canon Mode - ON.

Button text key: `sth_start.1001.can1`

**Tooltip:** *Sets a modifier than heavily influences the AI to pick the canon decision if presented with the option. Note that scenarios still occur depending on the game state. Dev Note: This is WIP. Decisions will be added over time.* (key `sth_start.1001.can.tooltip`)

### Shows if

The option is only shown if:

- Sth Random Maps: **no**
- Global flag *"STH_canon_mode_on"* is set

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"STH_canon_mode_on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 15 of 38: Quadrant Contact Isolation - OFF.

Button text key: `sth_start.1001.quadrant_isolation2`

**Tooltip:** *Removes starting communications between Alpha/Beta Quadrant empires and the Gamma and Delta Quadrants. Gamma Quadrant communications return when the Bajoran Wormhole is discovered, or in 2350 at the latest. Delta Quadrant communications return in 2340.* (key `sth_start.1001.quadrant_isolation.tooltip`)

### Shows if

The option is only shown if:

- Sth Random Maps: **no**
- **Not:** Global flag *"sth_quadrant_contact_isolation_mode"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"sth_quadrant_contact_isolation_mode"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_quadrant_contact_isolation_mode`

## Option 16 of 38: Quadrant Contact Isolation - ON.

Button text key: `sth_start.1001.quadrant_isolation1`

**Tooltip:** *Removes starting communications between Alpha/Beta Quadrant empires and the Gamma and Delta Quadrants. Gamma Quadrant communications return when the Bajoran Wormhole is discovered, or in 2350 at the latest. Delta Quadrant communications return in 2340.* (key `sth_start.1001.quadrant_isolation.tooltip`)

### Shows if

The option is only shown if:

- Sth Random Maps: **no**
- Global flag *"sth_quadrant_contact_isolation_mode"* is set

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"sth_quadrant_contact_isolation_mode"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 17 of 38: Increased Minor to Major Promotions - ON.

Button text key: `sth_start.1001.k`

**Tooltip:** *An event will run every 5 years once you are 60 years into the game, which may randomly promote a minor empire to a major empire.* (key `sth_start.1001.k.tooltip`)

### Shows if

The option is only shown if:

- Global flag *"sth_full_experience"* is set

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"sth_full_experience"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 18 of 38: Increased Minor to Major Promotions OFF.

Button text key: `sth_start.1001.l`

**Tooltip:** *Minor Empires will only experience a very small chance of being promoted to a major or medium empire, as it has always been.* (key `sth_start.1001.l.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_full_experience"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"sth_full_experience"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_full_experience`

## Option 19 of 38: AI UFP Formation Mode - OFF.

Button text key: `sth_start.1001.d`

**Tooltip:** *This mode is available if the AI is playing any of the Federation Founders, which will help ensure the UFP is formed in your playthrough.* (key `sth_start.1001.d.tooltip`)

### Shows if

The option is only shown if:

- Is player-controlled
- Sth Random Maps: **no**
- Is Multiplayer: **no**
- Sth Ufp Valid Maps: **yes**
- **None of these:**
  - Has Ai Personality: Federation Founders
  - Country flag *"united_earth"* is set
  - Country flag *"vulcan_high_command"* is set
  - Country flag *"tellarian_technocracy"* is set
  - Country flag *"andorian_empire"* is set
  - Country flag *"confederacy_of_earth"* is set
  - Country flag *"terran_empire"* is set
  - Country flag *"start_ufp"* is set

### Effects

- Custom Gui: STH Red Option
- Set country flag *"start_ufp"*
- Trigger event [sth_start.102](https://www.stnewhorizons.org/ai/events/sth_start.102.md)

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`)

### Flags set

`start_ufp`

## Option 20 of 38: AI UFP Formation Mode - ON.

Button text key: `sth_start.1001.m`

**Tooltip:** *This mode is available if the AI is playing any of the Federation Founders, which will help ensure the UFP is formed in your playthrough.* (key `sth_start.1001.d.tooltip`)

### Requires

The option can only be picked if:

- Country flag *"start_ufp"* is set

### Shows if

The option is only shown if:

- Is player-controlled
- Is Multiplayer: **no**
- Sth Ufp Valid Maps: **yes**
- Country flag *"start_ufp"* is set
- **None of these:**
  - Has Ai Personality: Federation Founders
  - Country flag *"united_earth"* is set
  - Country flag *"vulcan_high_command"* is set
  - Country flag *"tellarian_technocracy"* is set
  - Country flag *"andorian_empire"* is set
  - Country flag *"confederacy_of_earth"* is set
  - Country flag *"terran_empire"* is set

### Effects

- Custom Gui: STH Green Option
- Set country flag *"start_ufp"*
- Trigger event [sth_start.102](https://www.stnewhorizons.org/ai/events/sth_start.102.md)

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`)

### Flags set

`start_ufp`

## Option 21 of 38: Realistic Map Expansion (beta) - OFF.

Button text key: `sth_start.1001.survey2`

**Tooltip:** *Slowdown expansion of the galaxy by significantly increasing survey time. Dev Note: This mode is still under beta testing, so play with caution.* (key `sth_start.1001.survey1.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Global flag *"sth_survey_slowdown_on"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"sth_survey_slowdown_on"*
- ***Behind the scenes:***
  - **For every country:**
    - **If the following is true:**
      - Is player-controlled OR Is Expansion Level 1: OR Is Sth Fallen Empire:
    - **Then do:**
      - Apply modifier **"Realistic Expansion"** for -1 days
    - **If the following is true:**
      - **Not:** Has active modifier **Realistic Expansion**
      - Is AI-controlled
      - Is Expansion Level 1: **yes**
    - **Then do:**
      - Apply modifier **"Realistic Expansion"** for -1 days
    - **If the following is true:**
      - Is AI-controlled
      - Is Expansion Level 2: **yes**
    - **Then do:**
      - Apply modifier **"Realistic Expansion I"** for -1 days
    - **If the following is true:**
      - Is AI-controlled
      - Is Expansion Level 3: **yes**
    - **Then do:**
      - Apply modifier **"Realistic Expansion II"** for -1 days
    - **If the following is true:**
      - Is AI-controlled
      - Is Expansion Level 4: **yes**
    - **Then do:**
      - Apply modifier **"Realistic Expansion III"** for -1 days
    - **If the following is true:**
      - Is AI-controlled
      - Is Expansion Level 5: **yes**
    - **Then do:**
      - Apply modifier **"Realistic Expansion IV"** for -1 days
    - **If the following is true:**
      - Is AI-controlled
      - Is Expansion Level 1: **no**
      - Is Expansion Level 2: **no**
      - Is Expansion Level 3: **no**
      - Is Expansion Level 4: **no**
      - Is Sth Fallen Empire: **no**
    - **Then do:**
      - Apply modifier **"Realistic Expansion III"** for -1 days
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_survey_slowdown_on`

## Option 22 of 38: Realistic Map Expansion (beta) - ON.

Button text key: `sth_start.1001.survey1`

**Tooltip:** *Return survey speed to normal.* (key `sth_start.1001.survey2.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- Global flag *"sth_survey_slowdown_on"* is set

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"sth_survey_slowdown_on"*
- ***Behind the scenes:***
  - **For every country:**
    - **If the following is true:**
      - Has active modifier **Realistic Expansion**
    - **Then do:**
      - Remove modifier **"Realistic Expansion"**
    - **If the following is true:**
      - Has active modifier **Realistic Expansion I**
    - **Then do:**
      - Remove modifier **"Realistic Expansion I"**
    - **If the following is true:**
      - Has active modifier **Realistic Expansion II**
    - **Then do:**
      - Remove modifier **"Realistic Expansion II"**
    - **If the following is true:**
      - Has active modifier **Realistic Expansion III**
    - **Then do:**
      - Remove modifier **"Realistic Expansion III"**
    - **If the following is true:**
      - Has active modifier **Realistic Expansion IV**
    - **Then do:**
      - Remove modifier **"Realistic Expansion IV"**
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 23 of 38: Vanilla Survey Speed - OFF.

Button text key: `sth_start.1001.nsurvey2`

**Tooltip:** *Return survey speeds to Vanilla levels.* (key `sth_start.1001.nsurvey1.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- **Not:** Global flag *"sth_normal_survey_slowdown_on"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"sth_normal_survey_slowdown_on"*
- ***Behind the scenes:***
  - **For every country:**
    - Apply modifier **"Realistic Expansion Random Maps"** for -1 days
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_normal_survey_slowdown_on`

## Option 24 of 38: Vanilla Survey Speed - ON.

Button text key: `sth_start.1001.nsurvey1`

**Tooltip:** *Return survey speed to normal.* (key `sth_start.1001.nsurvey2.tooltip`)

### Shows if

The option is only shown if:

- Is Multiplayer: **no**
- Global flag *"sth_normal_survey_slowdown_on"* is set

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"sth_normal_survey_slowdown_on"*
- ***Behind the scenes:***
  - **For every country:**
    - **If the following is true:**
      - Has active modifier **Realistic Expansion Random Maps**
    - **Then do:**
      - Remove modifier **"Realistic Expansion Random Maps"**
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 25 of 38: More Wars Mode - ON.

Button text key: `sth_start.1001.war1`

**Tooltip:** *This mode creates more war scenarios resulting in countries that dislike you being more inclined to declare war on you, even if you think your fleet power makes you safe.* (key `sth_start.1001.war1.tooltip`)

### Shows if

The option is only shown if:

- Global flag *"sth_more_wars_mode"* is set

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"sth_more_wars_mode"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 26 of 38: More Wars Mode - OFF.

Button text key: `sth_start.1001.war2`

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_more_wars_mode"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"sth_more_wars_mode"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_more_wars_mode`

## Option 27 of 38: Borg Sleep Cycle Mode - ON.

Button text key: `sth_start.1001.borg1`

**Tooltip:** *This mode activates a feature that puts the Borg into a sleep cycle for a decreasing amount of years (length decreases as each era passes) this sleep cycle prevents the Borg from declaring war whilst they are in it.* (key `sth_start.1001.borg1.tooltip`)

### Shows if

The option is only shown if:

- Global flag *"sth_borg_cooldown_on"* is set

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"sth_borg_cooldown_on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 28 of 38: Borg Sleep Cycle Mode - OFF.

Button text key: `sth_start.1001.borg2`

**Tooltip:** *This mode activates a feature that puts the Borg into a sleep cycle for a decreasing amount of years (length decreases as each era passes) this sleep cycle prevents the Borg from declaring war whilst they are in it.* (key `sth_start.1001.borg2.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_borg_cooldown_on"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"sth_borg_cooldown_on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_borg_cooldown_on`

## Option 29 of 38: Storms Mode - ON.

Button text key: `sth_start.1001.storm1`

**Tooltip:** *Storms will spawn if you have the Cosmic Storms DLC, but be aware they do carry a small performance decrease.* (key `sth_start.1001.storm1.tooltip`)

### Shows if

The option is only shown if:

- Has Cosmic Storms Dlc: **yes**
- Global flag *"stnh_cosmic_storms_on"* is set

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"stnh_cosmic_storms_on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 30 of 38: Storms Mode - OFF.

Button text key: `sth_start.1001.storm2`

**Tooltip:** *Prevents storms from triggering regardless of whether you have them active.* (key `sth_start.1001.storm2.tooltip`)

### Shows if

The option is only shown if:

- Has Cosmic Storms Dlc: **yes**
- **Not:** Global flag *"stnh_cosmic_storms_on"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"stnh_cosmic_storms_on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)
- ***Behind the scenes:***
  - **Target "global event country":**
    - Trigger event [cstorms.905](https://www.stnewhorizons.org/ai/events/cstorms.905.md) after 3600 days

### Triggers events

- [`cstorms.905`](https://www.stnewhorizons.org/ai/events/cstorms.905.md)
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`stnh_cosmic_storms_on`

## Option 31 of 38: Manage STNH Ethics and Pop Factions.

Button text key: `sth_start.1001.ethics`

**Tooltip:** *Our testing has shown pop ethics and pop factions cause additional load on the mod; they can be managed here via this menu.* (key `sth_start.1001.ethics.tooltip`)

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"stnh_cosmic_storms_on"*
- Trigger event [sth_start.1200](https://www.stnewhorizons.org/ai/events/sth_start.1200.md)

### Triggers events

- [Pop Ethics & Faction Options](https://www.stnewhorizons.org/ai/events/sth_start.1200.md) (`sth_start.1200`)

## Option 32 of 38: Naval Cap Penalty - ON.

Button text key: `sth_start.1001.naval1`

**Tooltip:** *Adds an additional harsh penalty to ship upkeep if the country goes over the Navy Cap.* (key `sth_start.1001.navalpen.tooltip`)

### Shows if

The option is only shown if:

- Global flag *"sth_naval_cap_penalty_on"* is set

### Effects

- Custom Gui: STH Green Option
- Remove global flag *"sth_naval_cap_penalty_on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 33 of 38: Naval Cap Penalty - OFF.

Button text key: `sth_start.1001.naval2`

**Tooltip:** *Adds an additional harsh penalty to ship upkeep if the country goes over the Navy Cap.* (key `sth_start.1001.navalpen.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_naval_cap_penalty_on"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"sth_naval_cap_penalty_on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_naval_cap_penalty_on`

## Option 34 of 38: Access the knowledge of the Q.

Button text key: `sth_start.1001.qpedia`

**Tooltip:** *Access the mod Q-tips and specifically created guide articles to help you navigate the STNH experience. Dev Note: These guides are a continued WIP, for more information join us in our Discord server or check our FAQs. Are we missing something, feel free to have a go at writing it and send it to us.* (key `sth_start.1001.qpedia.tooltip`)

### Shows if

The option is only shown if:

- Years passed: more than 1

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_qpedia.1](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`)

## Option 35 of 38: Remove the Borg.

Button text key: `sth_start.1001.borg`

**Tooltip:** *Warning. This is a one time option that will remove the Borg and all Borg events from the game, it can only be picked on game start and is irreversible.* (key `sth_start.1001.borg.tooltip`)

### Shows if

The option is only shown if:

- **For any country where:**
  - Is AI-controlled
  - Country flag *"the_borg_collective"* is set

### Effects

- Custom Gui: STH Green Option
- *Dialog only - no gameplay effects*
- **Response text:** Apparently, Resistance is Futile, or perhaps too hard.... ah well Snap.
- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"the_borg_collective"* is set
  - Destroy country: yes

## Option 36 of 38: Classic Birth of the Federation expansion - OFF

Button text key: `sth_start.1001.birthexpansion1`

### Shows if

The option is only shown if:

- Sth Botf Map: **yes**
- **Not:** Global flag *"sth_birth_of_the_federation_classical_expansion_on"* is set

### Effects

- Custom Gui: STH Red Option
- Trigger event [sth_start.1300](https://www.stnewhorizons.org/ai/events/sth_start.1300.md)

### Triggers events

- [The classic Birth of the Federation country expansion](https://www.stnewhorizons.org/ai/events/sth_start.1300.md) (`sth_start.1300`)

## Option 37 of 38: Classic Birth of the Federation expansion - ON

Button text key: `sth_start.1001.birthexpansion2`

**Tooltip:** *Classic Birth of the Federation expansion - ON* (key `sth_start.1001.birthexpansion2`)

### Shows if

The option is only shown if:

- Sth Botf Map: **yes**
- Global flag *"sth_birth_of_the_federation_classical_expansion_on"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_start.1300](https://www.stnewhorizons.org/ai/events/sth_start.1300.md)

### Triggers events

- [The classic Birth of the Federation country expansion](https://www.stnewhorizons.org/ai/events/sth_start.1300.md) (`sth_start.1300`)

## Option 38 of 38: Unlock Pre-TNG Techs.

Button text key: `sth_start.1001.tng`

**Tooltip:** *This option will allow you to unlock specific technologies not part of the TNG era setup or pick technologies choices that are not enabled by default.* (key `sth_start.1001.tng.tooltip`)

### Shows if

The option is only shown if:

- Is Tng Era: **yes**

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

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

## Triggered By (12)

Events that fire this event:

- [Galactic Wars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.2.md) (`STH_galactic_war.2`) - via option 1 "Switch on Canon Wars Mode.", option 2 "Switch off Canon Wars Mode."
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 3 "Speak to the Q."
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - via option 18 "Back."
- [An Extra Challenge](https://www.stnewhorizons.org/ai/events/sth_start.100.md) (`sth_start.100`) - via option 1 "I would like the extra challenge.", option 2 "No thank you."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`) - via option 1 "Ensure the formation of the UFP.", option 2 "No thank you."
- [The Great Technology Race (beta)](https://www.stnewhorizons.org/ai/events/sth_start.110.md) (`sth_start.110`) - via option 1 "I would like the extra challenge.", option 2 "No thank you."
- [`sth_start.1000`](https://www.stnewhorizons.org/ai/events/sth_start.1000.md) - via its own effects (not a specific option)
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 2 "Hybrid Voth Start.", option 7 "STNH No Crisis Mode - OFF.", option 8 "STNH No Crisis Mode - ON.", option 9 "Sandbox Mode - OFF.", option 10 "Sandbox Mode - ON.", option 13 "Canon Mode - OFF.", option 14 "Canon Mode - ON.", option 15 "Quadrant Contact Isolation - OFF.", option 16 "Quadrant Contact Isolation - ON.", option 17 "Increased Minor to Major Promotions - ON.", option 18 "Increased Minor to Major Promotions OFF.", option 21 "Realistic Map Expansion (beta) - OFF.", option 22 "Realistic Map Expansion (beta) - ON.", option 23 "Vanilla Survey Speed - OFF.", option 24 "Vanilla Survey Speed - ON.", option 25 "More Wars Mode - ON.", option 26 "More Wars Mode - OFF.", option 27 "Borg Sleep Cycle Mode - ON.", option 28 "Borg Sleep Cycle Mode - OFF.", option 29 "Storms Mode - ON.", option 30 "Storms Mode - OFF.", option 32 "Naval Cap Penalty - ON.", option 33 "Naval Cap Penalty - OFF."
- [`sth_start.1003`](https://www.stnewhorizons.org/ai/events/sth_start.1003.md) - via its own effects (not a specific option)
- [Pop Ethics & Faction Options](https://www.stnewhorizons.org/ai/events/sth_start.1200.md) (`sth_start.1200`) - via option 1 "Switch off Ethics & Factions.", option 2 "Switch off for the AI.", option 3 "Play Vanilla Style.", option 4 "Back"
- [The classic Birth of the Federation country expansion](https://www.stnewhorizons.org/ai/events/sth_start.1300.md) (`sth_start.1300`) - via option 1 "Set only the classic majors to expand.", option 2 "Allow other empires to expand too."
- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`) - via option 23 "Continue."

## Triggers (16)

Events this event fires:

- [`cstorms.905`](https://www.stnewhorizons.org/ai/events/cstorms.905.md) - from option 30
- [`STH_babel.1`](https://www.stnewhorizons.org/ai/events/STH_babel.1.md) - from option 13
- [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`) - from option 13
- [Galactic Wars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.2.md) (`STH_galactic_war.2`) - from option 11, option 12
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - from option 34
- [`STH_quadrant_isolation.1`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.1.md) - from option 1
- [`STH_quadrant_isolation.8`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.8.md) - from option 1
- [An Extra Challenge](https://www.stnewhorizons.org/ai/events/sth_start.100.md) (`sth_start.100`) - from option 3, option 4
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`) - from option 19, option 20
- [The Great Technology Race (beta)](https://www.stnewhorizons.org/ai/events/sth_start.110.md) (`sth_start.110`) - from option 5, option 6
- [`sth_start.114`](https://www.stnewhorizons.org/ai/events/sth_start.114.md) - from option 1
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - from option 2, option 7, option 8, option 9, option 10, option 13, option 14, option 15, option 16, option 17, option 18, option 21, option 22, option 23, option 24, option 25, option 26, option 27, option 28, option 29, option 30, option 32, option 33
- [Pop Ethics & Faction Options](https://www.stnewhorizons.org/ai/events/sth_start.1200.md) (`sth_start.1200`) - from option 31
- [The classic Birth of the Federation country expansion](https://www.stnewhorizons.org/ai/events/sth_start.1300.md) (`sth_start.1300`) - from option 36, option 37
- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`) - from option 38
- [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `start_canon_wars`, `start_challenge_mode`, `start_tech_slowdown`, `start_ufp`, `sth_borg_cooldown_on`, `STH_canon_mode_on`, `sth_full_experience`, `sth_more_wars_mode`, `sth_naval_cap_penalty_on`, `sth_normal_survey_slowdown_on`, `sth_quadrant_contact_isolation_mode`, `sth_survey_slowdown_on`, `stnh_cosmic_storms_on`, `stnh_no_crisis_mode`, `stnh_no_events_mode`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
