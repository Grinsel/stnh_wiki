# The Rifts are open

- **Type:** Event
- **ID:** `STH_undine_story.72`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.72](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.72)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** The Rifts are open (text key `STH_undine_story.72.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineThreat` ([image](https://www.stnewhorizons.org/pictures/undineThreat.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The have been opened, deploy our forces and begin the invasion of these aliens realms. Our first target should be to deploy our infestation virus into the system and convert it into a Fluidic zone and allow us to create a beachhead into their territory.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Undine War Preparations"**
- Add Seen Bypass Type: Fluidic Rift
- Set country flag *"rift_event_spawn"* (10 days)
- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_system_1"* is set
  - Remember this globally as target *"rift_system_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"delta_target_1"* is set
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"delta_target_1"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "delta target 1"
      - **Any System Planet:**
        - Is not the homeworld
    - Set star flag *"delta_target_1_system"*
- **If the following is true:**
  - Country flag *"undine_invasion_war_gamma"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"gamma_target_1"* is set
    - Remember this as target *"gamma_target_1"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random country:**
    - **Where:**
      - Country flag *"gamma_target_2"* is set
    - Remember this as target *"gamma_target_2"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "gamma target 1"
      - **Any System Planet:**
        - Is not the capital
    - Remember this as target *"gamma_target_system_1"*
    - Set star flag *"gamma_target_system_1"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "gamma target 2"
      - **Any System Planet:**
        - Is not the capital
    - Remember this as target *"gamma_target_system_2"*
    - Set star flag *"gamma_target_system_2"*
- **If the following is true:**
  - Country flag *"undine_invasion_war_delta"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"delta_target_1"* is set
    - Remember this as target *"delta_target_2"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "delta target 2"
      - **Any System Planet:**
        - Is not the capital
    - Remember this as target *"delta_target_system_1"*
    - Set star flag *"delta_target_system_1_system"*
- **If the following is true:**
  - Country flag *"undine_invasion_war_alphabeta"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"alpha_beta_target_1"* is set
    - Remember this as target *"alpha_beta_target_1"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random country:**
    - **Where:**
      - Country flag *"alpha_beta_target_2"* is set
    - Remember this as target *"alpha_beta_target_2"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random country:**
    - **Where:**
      - Country flag *"alpha_beta_target_3"* is set
    - Remember this as target *"alpha_beta_target_3"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "alpha beta target 1"
      - Is Capital System: **no**
    - Remember this as target *"alphabeta_target_system_1"*
    - Set star flag *"alphabeta_target_system_1_system"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "alpha beta target 2"
      - Is Capital System: **no**
    - Remember this as target *"alphabeta_target_system_2"*
    - Set star flag *"alphabeta_target_system_2_system"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "alpha beta target 3"
      - Is Capital System: **no**
    - Remember this as target *"alphabeta_target_system_3"*
    - Set star flag *"alphabeta_target_system_3_system"*
- **If the following is true:**
  - Country flag *"undine_invasion_war_all"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"alpha_beta_target_3"* is set
    - Remember this as target *"alpha_beta_target_3"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random country:**
    - **Where:**
      - Country flag *"gamma_target_1"* is set
    - Remember this as target *"gamma_target_1"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random country:**
    - **Where:**
      - Country flag *"delta_target_1"* is set
    - Remember this as target *"delta_target_1"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random country:**
    - **Where:**
      - Country flag *"alpha_beta_target_1"* is set
    - Remember this as target *"alpha_beta_target_1"*
    - Add Seen Bypass Type: Fluidic Rift
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "alpha beta target 3"
      - Is Capital System: **no**
    - Remember this as target *"alphabeta_target_system_3"*
    - Set star flag *"alphabeta_target_system_3_system"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "alpha beta target 1"
      - Is Capital System: **no**
    - Remember this as target *"alphabeta_target_system_1"*
    - Set star flag *"alphabeta_target_system_1_system"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "delta target 1"
      - **None of the following:**
        - **Any System Planet:**
          - Is not the capital
          - Is not the homeworld
    - Remember this as target *"delta_target_system_1"*
    - Set star flag *"delta_target_system_1_system"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "gamma target 1"
      - **None of the following:**
        - **Any System Planet:**
          - Is not the capital
          - Has Carrier Flag: Founders Planet
          - Is not the homeworld
    - Remember this as target *"gamma_target_system_1"*
    - Set star flag *"gamma_target_system_1_system"*

## Options (4)

1. Rfits Opened.
2. Rfits Opened.
3. Rfits Opened.
4. Rfits Opened.

## Option 1 of 4: Rfits Opened.

Button text key: `STH_undine_story.72.a`

### Shows if

The option is only shown if:

- Country flag *"undine_invasion_war_alphabeta"* is set

### Effects

- Establish Communications: Event Target:BorgCollective
- Establish Communications: Event Target:Alpha Beta Target 1
- Establish Communications: Event Target:Alpha Beta Target 2
- Establish Communications: Event Target:Alpha Beta Target 3
- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_system_1"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Gateway
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_home_1"*
- Trigger event [STH_undine_story.73](https://www.stnewhorizons.org/ai/events/STH_undine_story.73.md) after 4 days

### Triggers events

- [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.73.md) (`STH_undine_story.73`)

### Flags set

`fluidic_rift`, `rift_event_spawn`

## Option 2 of 4: Rfits Opened.

Button text key: `STH_undine_story.72.a`

### Shows if

The option is only shown if:

- Country flag *"undine_invasion_war_delta"* is set

### Effects

- Establish Communications: Event Target:BorgCollective
- Establish Communications: Event Target:Delta Target 1
- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_system_1"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Gateway
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_home_1"*
- Trigger event [STH_undine_story.74](https://www.stnewhorizons.org/ai/events/STH_undine_story.74.md) after 4 days

### Triggers events

- [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.74.md) (`STH_undine_story.74`)

### Flags set

`fluidic_rift`, `rift_event_spawn`

## Option 3 of 4: Rfits Opened.

Button text key: `STH_undine_story.72.a`

### Shows if

The option is only shown if:

- Country flag *"undine_invasion_war_gamma"* is set

### Effects

- Establish Communications: Event Target:BorgCollective
- Establish Communications: Event Target:Gamma Target 1
- Establish Communications: Event Target:Gamma Target 2
- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_system_1"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Gateway
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_home_1"*
- Trigger event [STH_undine_story.75](https://www.stnewhorizons.org/ai/events/STH_undine_story.75.md) after 4 days

### Triggers events

- [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.75.md) (`STH_undine_story.75`)

### Flags set

`fluidic_rift`, `rift_event_spawn`

## Option 4 of 4: Rfits Opened.

Button text key: `STH_undine_story.72.a`

### Shows if

The option is only shown if:

- Country flag *"undine_invasion_war_all"* is set

### Effects

- Establish Communications: Event Target:BorgCollective
- Establish Communications: Event Target:Gamma Target 1
- Establish Communications: Event Target:Delta Target 1
- Establish Communications: Event Target:Alpha Beta Target 1
- Establish Communications: Event Target:Alpha Beta Target 3
- **Pick a random system:**
  - **Where:**
    - Star flag *"rift_system_1"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Gateway
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_home_1"*
- Trigger event [STH_undine_story.76](https://www.stnewhorizons.org/ai/events/STH_undine_story.76.md) after 4 days

### Triggers events

- [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.76.md) (`STH_undine_story.76`)

### Flags set

`fluidic_rift`, `rift_event_spawn`

## Triggers (4)

Events this event fires:

- [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.73.md) (`STH_undine_story.73`) - from option 1
- [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.74.md) (`STH_undine_story.74`) - from option 2
- [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.75.md) (`STH_undine_story.75`) - from option 3
- [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.76.md) (`STH_undine_story.76`) - from option 4

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Rifts are open](https://www.stnewhorizons.org/ai/events/STH_undine_story.72.md) (`STH_undine_story.72`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Rifts are open](https://www.stnewhorizons.org/ai/events/STH_undine_story.72.md) (`STH_undine_story.72`) <- **this event**
- depth 1: [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.73.md) (`STH_undine_story.73`)
- depth 1: [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.74.md) (`STH_undine_story.74`)
- depth 1: [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.75.md) (`STH_undine_story.75`)
- depth 1: [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.76.md) (`STH_undine_story.76`)

## Flags set by this event

`alphabeta_target_system_1_system`, `alphabeta_target_system_2_system`, `alphabeta_target_system_3_system`, `delta_target_1_system`, `delta_target_system_1_system`, `fluidic_rift`, `gamma_target_system_1`, `gamma_target_system_1_system`, `gamma_target_system_2`, `rift_event_spawn`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
