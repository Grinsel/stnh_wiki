# Fluidic Breach Created

- **Type:** Event
- **ID:** `STH_undine_story.5000`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.5000](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.5000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Fluidic Breach Created (text key `STH_undine_story.5000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our Bio-Chemists have successfully created a new breach in the fluidic barrior, we now need a target destination in which we can spawn a linking rift into. Allowing us to travel between our domain and the domain of the unclean.

Our scouts have picked out the following systems that we could breach into...

## Trigger Conditions

The event can only fire if:

- Years passed: at least 220
- Country flag *"undine_vanguard"* is set
- Is at war
- **From:**
  - **None of these:**
    - Megastructure flag *"rift_event_spawn"* is set
  - Is Megastructure Type: Fluidic Rift Generator OR Is Megastructure Type: Fluidic Rift Gateway

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is at war with Target "undine vanguard"
  - Remember this as target *"rift_destination_country_1"*
  - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - Is not the capital
    - Remember this as target *"rift_destination_planet_1"*
    - Set star flag *"rift_destination_system_1"* (5 days)
- **Pick a random country:**
  - **Where:**
    - Is at war with Target "undine vanguard"
  - Remember this as target *"rift_destination_country_1"*
  - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - Is not the capital
      - **Not:** Is the same as Target "rift destination planet 1"
    - Remember this as target *"rift_destination_planet_2"*
    - Set star flag *"rift_destination_system_2"* (5 days)
- **Pick a random country:**
  - **Where:**
    - Is hostile to Target "undine vanguard"
    - **None of these:**
      - Is the same as Target "rift destination country 1"
      - Is the same as Target "rift destination country 2"
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"rift_destination_country_3"*
  - **Pick a random system:**
    - **Where:**
      - Is Capital System: **no**
      - The owner exists
      - **The owner:**
        - Has Established Contact: Event Target:Undine Vanguard
      - **None of these:**
        - Is the same as Target "rift destination planet 1"
        - Is the same as Target "rift destination planet 2"
    - Remember this as target *"rift_destination_planet_3"*
    - Set star flag *"rift_destination_system_3"* (5 days)
- **Pick a random country:**
  - **Where:**
    - Is hostile to Target "undine vanguard"
    - The owner exists
    - **The owner:**
      - Has Established Contact: Event Target:Undine Vanguard
    - **None of these:**
      - Is the same as Target "rift destination country 1"
      - Is the same as Target "rift destination country 2"
      - Is the same as Target "rift destination country 3"
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"rift_destination_country_4"*
  - **Pick a random system:**
    - **Where:**
      - Is Capital System: **no**
    - Remember this as target *"rift_destination_planet_4"*
    - Set star flag *"rift_destination_system_4"* (5 days)
- **Pick a random country:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "rift destination country 1"
      - Is the same as Target "rift destination country 2"
      - Is the same as Target "rift destination country 3"
      - Is the same as Target "rift destination country 4"
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"rift_destination_country_5"*
  - **Pick a random system:**
    - **Where:**
      - Is Capital System: **no**
    - Remember this as target *"rift_destination_planet_5"*
    - Set star flag *"rift_destination_system_5"* (5 days)

## Options (7)

1. System \[rift_destination_system_1.GetName\] belonging to \[rift_destination_country_1.GetName\].
2. System \[rift_destination_system_2.GetName\] belonging to \[rift_destination_country_2.GetName\].
3. System \[rift_destination_system_2.GetName\] belonging to \[rift_destination_country_2.GetName\].
4. System \[rift_destination_system_3.GetName\] belonging to \[rift_destination_country_3.GetName\].
5. System \[rift_destination_system_4.GetName\] belonging to \[rift_destination_country_4.GetName\].
6. Revised List.
7. Cancel Rift Creation.

## Option 1 of 7: System \[rift_destination_system_1.GetName\] belonging to \[rift_destination_country_1.GetName\].

Button text key: `STH_undine_story.5000.a`

### Shows if

The option is only shown if:

- Target "rift destination planet 1" exists

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_destination_system_1"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@prev = true*

### Flags set

`fluidic_rift`

## Option 2 of 7: System \[rift_destination_system_2.GetName\] belonging to \[rift_destination_country_2.GetName\].

Button text key: `STH_undine_story.5000.b`

### Shows if

The option is only shown if:

- Target "rift destination planet 2" exists

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_destination_system_2"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@prev = true*

### Flags set

`fluidic_rift`

## Option 3 of 7: System \[rift_destination_system_2.GetName\] belonging to \[rift_destination_country_2.GetName\].

Button text key: `STH_undine_story.5000.b`

### Shows if

The option is only shown if:

- Target "rift destination planet 3" exists

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_destination_system_3"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@prev = true*

### Flags set

`fluidic_rift`

## Option 4 of 7: System \[rift_destination_system_3.GetName\] belonging to \[rift_destination_country_3.GetName\].

Button text key: `STH_undine_story.5000.c`

### Shows if

The option is only shown if:

- Target "rift destination planet 4" exists

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_destination_system_4"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@prev = true*

### Flags set

`fluidic_rift`

## Option 5 of 7: System \[rift_destination_system_4.GetName\] belonging to \[rift_destination_country_4.GetName\].

Button text key: `STH_undine_story.5000.d`

### Shows if

The option is only shown if:

- Target "rift destination planet 5" exists

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_destination_system_5"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@prev = true*

### Flags set

`fluidic_rift`

## Option 6 of 7: Revised List.

Button text key: `STH_undine_story.5000.f`

### Effects

- Trigger event [STH_undine_story.5000](https://www.stnewhorizons.org/ai/events/STH_undine_story.5000.md)

### Triggers events

- [Fluidic Breach Created](https://www.stnewhorizons.org/ai/events/STH_undine_story.5000.md) (`STH_undine_story.5000`)

## Option 7 of 7: Cancel Rift Creation.

Button text key: `STH_undine_story.5000.g`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_megastructure_built`

## Triggered By (1)

Events that fire this event:

- [Fluidic Breach Created](https://www.stnewhorizons.org/ai/events/STH_undine_story.5000.md) (`STH_undine_story.5000`) - via option 6 "Revised List."

## Triggers (1)

Events this event fires:

- [Fluidic Breach Created](https://www.stnewhorizons.org/ai/events/STH_undine_story.5000.md) (`STH_undine_story.5000`) - from option 6

## Flags set by this event

`fluidic_rift`, `rift_destination_system_1`, `rift_destination_system_2`, `rift_destination_system_3`, `rift_destination_system_4`, `rift_destination_system_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
