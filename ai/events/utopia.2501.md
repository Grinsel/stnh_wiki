# A Cybernetic Revolution

- **Type:** Event
- **ID:** `utopia.2501`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2501](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** A Cybernetic Revolution (text key `utopia.2501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cybernetics` ([image](https://www.stnewhorizons.org/pictures/cybernetics.webp))
- **Source file:** `utopia_on_action_events.txt`

## Description

The cybernetic conversion process has been completed! All of our citizens have now been equipped with neural implants and basic cybernetic suites. The infrastructure is also in place to gradually modify any new citizens that are born within our nation, so that they can experience all the benefits of technology from an early age.

Henceforth, our species shall be known as the \[Root.GetSpeciesNamePlural\]!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Is Exact Same Species: Root
- **Then do:**
  - **Weighted Random Owned Pop Group:**
    - **Where:**
      - Is Exact Same Species: Root
    - Create Cybernetic Species Mod: **yes**
    - **The species:**
      - Remember this as target *"new_main_species"*
- **Otherwise:**
  - **Weighted Random Owned Pop Group:**
    - **Where:**
      - Is the same species as The root scope
    - Create Cybernetic Species Mod: **yes**
    - **The species:**
      - Remember this as target *"new_main_species"*
- **Change Dominant Species:**
  - Species: Event Target:New Main Species
- **If the following is true:**
  - Is not a Hive Mind
- **Then do:**
  - **Repeat while:**
    - **Where:**
      - **Any Owned Pop Group:**
        - Is sapient
        - **The species:**
          - **None of these:**
            - Has trait **Cybernetic**
            - Has trait **Mechanical**
            - Has trait **Machine**
            - Has trait **Hive-Minded**
    - **Weighted Random Owned Pop Group:**
      - **Where:**
        - Is sapient
        - **The species:**
          - **None of these:**
            - Has trait **Cybernetic**
            - Has trait **Mechanical**
            - Has trait **Machine**
            - Has trait **Hive-Minded**
      - Create Cybernetic Species Mod: **yes**
- **Otherwise, if:**
  - Is a Hive Mind
- **Then do:**
  - **Repeat while:**
    - **Where:**
      - **Any Owned Pop Group:**
        - Is sapient
        - **The species:**
          - Has trait **Hive-Minded**
          - **None of these:**
            - Has trait **Cybernetic**
            - Has trait **Mechanical**
            - Has trait **Machine**
    - **Weighted Random Owned Pop Group:**
      - **Where:**
        - Is sapient
        - **The species:**
          - Has trait **Hive-Minded**
          - **None of these:**
            - Has trait **Cybernetic**
            - Has trait **Mechanical**
            - Has trait **Machine**
      - Create Cybernetic Species Mod: **yes**
- **Repeat while:**
  - **Where:**
    - **For any owned leader where:**
      - **The species:**
        - **None of these:**
          - Has trait **Cybernetic**
          - Has trait **Mechanical**
          - Has trait **Machine**
  - **Pick a random owned leader:**
    - **Where:**
      - **The species:**
        - **None of these:**
          - Has trait **Cybernetic**
          - Has trait **Mechanical**
          - Has trait **Machine**
    - **The root scope -> The capital planet:**
      - **Create Pop Group:**
        - Species: Prev
        - **Effect:**
          - Remember this as target *"last_created_pop_group"*
      - **Target "last created pop group":**
        - Create Cybernetic Species Mod: **yes**
        - Kill All Pop: **yes**
- **Repeat while:**
  - **Where:**
    - **Any Pool Leader:**
      - **The species:**
        - **None of these:**
          - Has trait **Cybernetic**
          - Has trait **Mechanical**
          - Has trait **Machine**
  - **Random Pool Leader:**
    - **Where:**
      - **The species:**
        - **None of these:**
          - Has trait **Cybernetic**
          - Has trait **Mechanical**
          - Has trait **Machine**
    - **The root scope -> The capital planet:**
      - **Create Pop Group:**
        - Species: Prev
        - **Effect:**
          - Remember this as target *"last_created_pop_group"*
      - **Target "last created pop group":**
        - Create Cybernetic Species Mod: **yes**
        - Kill All Pop: **yes**
- **Repeat while:**
  - **Where:**
    - **Any Owned Army:**
      - The species exists
      - **The species:**
        - **None of these:**
          - Has trait **Cybernetic**
          - Has trait **Mechanical**
          - Has trait **Machine**
  - **Random Owned Army:**
    - **Where:**
      - The species exists
      - **The species:**
        - **None of these:**
          - Has trait **Cybernetic**
          - Has trait **Mechanical**
          - Has trait **Machine**
    - **The root scope -> The capital planet:**
      - **Create Pop Group:**
        - Species: Prev.Species
        - **Effect:**
          - Remember this as target *"last_created_pop_group"*
      - **Target "last created pop group":**
        - Create Cybernetic Species Mod: **yes**
        - Kill All Pop: **yes**
- **Every Controlled Ship:**
  - **Where:**
    - Ship class is **Colony Ship**
    - **The species:**
      - **None of these:**
        - Has trait **Cybernetic**
        - Has trait **Mechanical**
        - Has trait **Machine**
  - **The root scope -> The capital planet:**
    - **Create Pop Group:**
      - Species: Prev
      - **Effect:**
        - Remember this as target *"last_created_pop_group"*
    - **Target "last created pop group":**
      - Create Cybernetic Species Mod: **yes**
      - Kill All Pop: **yes**
- **For every owned leader:**
  - **Where:**
    - **The species:**
      - Has trait **Cybernetic**
    - **None of these:**
      - Has trait **Cyborg**
      - Leader flag *"renowned_leader"* is set
      - Leader flag *"legendary_leader"* is set
  - Gain trait: **Cyborg**
- **Create Message:**
  - Type: MESSAGE ALL GAINED TRAIT
  - Localization: All eligible Leaders gained the $TRAIT|Y$ trait.
  - `days = 5`
  - **Variable:**
    - Type: Key
    - Value: Cyborg
    - Localization: TRAIT
  - **Variable:**
    - Key: TRAIT KEY
    - Value: Cyborg
  - **Variable:**
    - Key: Border
    - Value: GFX Invisible
- **Every Pool Leader:**
  - **Where:**
    - **The species:**
      - Has trait **Cybernetic**
    - **Not:** Has trait **Cyborg**
  - Gain trait: **Cyborg**
- Trigger event [observer.55](https://www.stnewhorizons.org/ai/events/observer.55.md)
- **For every country:**
  - **Where:**
    - Is player-controlled
    - **Not:** Is the same as The root scope
    - Has communications with The root scope
    - **The root scope:**
      - Is not primitive
  - Trigger event [utopia.2505](https://www.stnewhorizons.org/ai/events/utopia.2505.md) after 5 days

## Options (1)

1. It is the dawn of a new era.

## Option 1 of 1: It is the dawn of a new era.

Button text key: `utopia.2501.a`

## Triggers (1)

Events this event fires:

- [\[From.Capital.GetName\] Embraces Cybernetics](https://www.stnewhorizons.org/ai/events/utopia.2505.md) (`utopia.2505`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [A Cybernetic Revolution](https://www.stnewhorizons.org/ai/events/utopia.2501.md) (`utopia.2501`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A Cybernetic Revolution](https://www.stnewhorizons.org/ai/events/utopia.2501.md) (`utopia.2501`) <- **this event**
- depth 1: [\[From.Capital.GetName\] Embraces Cybernetics](https://www.stnewhorizons.org/ai/events/utopia.2505.md) (`utopia.2505`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
