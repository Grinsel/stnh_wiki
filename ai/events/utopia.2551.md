# The Synthetic Age

- **Type:** Event
- **ID:** `utopia.2551`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2551](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2551)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** The Synthetic Age (text key `utopia.2551.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_robot_assembly_plant` ([image](https://www.stnewhorizons.org/pictures/robot_assembly_plant.webp))
- **Source file:** `utopia_on_action_events.txt`

## Description

At last. The flesh cages that imprisoned us have been purged, and the neural patterns of our citizens have all been uploaded into new synthetic units. Disease and all other wellsprings of misery associated with an organic existence are now a thing of the past.

Future historians will no doubt refer to this as the beginning of a new age for our civilization, and perhaps for the entire galaxy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"synthetic_empire"*
- **If the following is true:**
  - Has policy: *"robots_outlawed"*
- **Then do:**
  - **Set Policy:**
    - Policy: Robot Pop Policy
    - Option: Allowed
    - Cooldown: **yes**
- **If the following is true:**
  - Has policy: *"ai_servitude"* OR Has policy: *"ai_outlawed"*
- **Then do:**
  - **Set Policy:**
    - Policy: Artificial Intelligence Policy
    - Option: Citizen Rights
    - Cooldown: **yes**
- **Give Technology:**
  - Tech: Bio Reactor
  - Message: **no**
- **Create a new species:**
  - Is Mod: **yes**
  - Name: This
  - Namelist: This
  - Plural: This
  - Class: Mechanical
  - Homeworld: Root.Species
  - Portrait: Default Robot
  - **Traits:**
    - Trait: Mechanical
  - **Effect:**
    - **The previous scope:**
      - **Depending on:**
        - Trigger: Is Species Class
        - **HUM:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Sd Hum Robot
        - **MAM:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Sd Mam Robot
        - **REP:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Sd Rep Robot
        - **AVI:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Sd Avi Robot
        - **ART:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Sd Art Robot
        - **MOL:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Sd Mol Robot
        - **FUN:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Sd Fun Robot
        - **PLANT:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Sd Pla Robot
        - **LITHOID:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Lith Machine
        - **NECROID:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Nec Machine
        - **AQUATIC:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Aqu Machine
        - **TOX:**
          - **The previous scope:**
            - **Change Species Characteristics:**
              - Portrait: Tox Machine
    - **Rename Species:**
      - Prompt Country: Root
      - Name List: Ascension List
    - Remember this as target *"new_robotic_species"*
- **Every Owned Pop Group:**
  - **Where:**
    - Is not being purged
    - **The species:**
      - Is Robotic: **no**
      - Is Livestock: **no**
  - Change Species: Event Target:New Robotic Species
- **Every Controlled Ship:**
  - **Where:**
    - Ship class is **Colony Ship**
    - **The species:**
      - Is Robotic: **no**
      - Is Livestock: **no**
  - Change Species: Event Target:New Robotic Species
- **Every Owned Army:**
  - **Where:**
    - The species exists
    - The planet exists
    - **The species:**
      - Is Robotic: **no**
      - Is Livestock: **no**
    - Army Type: Assault Army
  - **Modify Army:**
    - Name:
    - Type: Robot Army
    - Species: Event Target:New Robotic Species
- **Every Owned Army:**
  - **Where:**
    - The species exists
    - The planet exists
    - **The species:**
      - Is Robotic: **no**
      - Is Livestock: **no**
    - Army Type: Defense Army
  - **Modify Army:**
    - Name:
    - Type: Robotic Defense Army
    - Species: Event Target:New Robotic Species
- **For every owned leader:**
  - **Where:**
    - **Any one of:**
      - **The species:**
        - Is Robotic: **no**
        - Is Livestock: **no**
      - Has trait **Synthetic**
    - **None of these:**
      - Leader flag *"renowned_leader"* is set
      - Leader flag *"legendary_leader"* is set
  - Change Species: Event Target:New Robotic Species
  - Change Leader Portrait: Species
- **Every Pool Leader:**
  - **Where:**
    - **Any one of:**
      - **The species:**
        - Is Robotic: **no**
        - Is Livestock: **no**
      - Has trait **Synthetic**
  - Change Species: Event Target:New Robotic Species
  - Change Leader Portrait: Species
- **Change Dominant Species:**
  - Species: Event Target:New Robotic Species
- **For every owned leader:**
  - **Where:**
    - **The species:**
      - Has trait **Mechanical**
    - **None of these:**
      - Has trait **Synthetic**
      - Leader flag *"renowned_leader"* is set
      - Leader flag *"legendary_leader"* is set
  - Gain trait: **Synthetic**
  - Lose trait: **Cyborg**
- **Create Message:**
  - Type: MESSAGE ALL GAINED TRAIT
  - Localization: All eligible Leaders gained the $TRAIT|Y$ trait.
  - `days = 5`
  - **Variable:**
    - Type: Key
    - Value: Synthetic
    - Localization: TRAIT
  - **Variable:**
    - Key: TRAIT KEY
    - Value: Synthetic
  - **Variable:**
    - Key: Border
    - Value: GFX Invisible
- **Every Envoy:**
  - **Where:**
    - **The species:**
      - Is Robotic: **no**
      - Is Livestock: **no**
  - Change Species: Event Target:New Robotic Species
  - Change Leader Portrait: Species
- **Every Pool Leader:**
  - **Where:**
    - **The species:**
      - Has trait **Mechanical**
    - **Not:** Has trait **Synthetic**
  - Gain trait: **Synthetic**
  - Lose trait: **Cyborg**
- Trigger event [observer.4](https://www.stnewhorizons.org/ai/events/observer.4.md)
- **For every country:**
  - **Where:**
    - Is player-controlled
    - **Not:** Is the same as The root scope
    - Has communications with The root scope
  - Trigger event [utopia.2555](https://www.stnewhorizons.org/ai/events/utopia.2555.md) after 5 days
  - Trigger event [utopia.2556](https://www.stnewhorizons.org/ai/events/utopia.2556.md) after 10 days
- **If the following is true:**
  - **For any country where:**
    - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
    - Has **Fanatic Spiritualist** ethic
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
      - Has **Fanatic Spiritualist** ethic
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
    - Trigger event [utopia.2557](https://www.stnewhorizons.org/ai/events/utopia.2557.md) after 15 days
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country type is **Fail text**
      - Has **Fanatic Spiritualist** ethic
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
    - Trigger event [utopia.2557](https://www.stnewhorizons.org/ai/events/utopia.2557.md) after 15 days
- **ROOT:**
  - Set country flag *"synth_assimilation"*

## Options (2)

1. We are so much more than we once were.
2. We are so much more than we once were.

## Option 1 of 2: We are so much more than we once were.

Button text key: `utopia.2551.a`

**Tooltip:** *Gain access to the Assimilation Citizenship Species Right, allowing future additions to the populace to be turned into Synths.* (key `SYNTH_ASSIMILATION_CITIZENSHIP_ENABLED`)

### Shows if

The option is only shown if:

- Is not homicidal

## Option 2 of 2: We are so much more than we once were.

Button text key: `utopia.2551.a`

### Shows if

The option is only shown if:

- Is homicidal

## Triggers (3)

Events this event fires:

- [Synthetic Transformation](https://www.stnewhorizons.org/ai/events/utopia.2555.md) (`utopia.2555`) - from the event's own effects (not a specific option)
- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2556.md) (`utopia.2556`) - from the event's own effects (not a specific option)
- [`utopia.2557`](https://www.stnewhorizons.org/ai/events/utopia.2557.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`) <- **this event**
- depth 1: [Synthetic Transformation](https://www.stnewhorizons.org/ai/events/utopia.2555.md) (`utopia.2555`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2556.md) (`utopia.2556`)
- depth 1: [`utopia.2557`](https://www.stnewhorizons.org/ai/events/utopia.2557.md)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2558.md) (`utopia.2558`)

## Flags set by this event

`synth_assimilation`, `synthetic_empire`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
