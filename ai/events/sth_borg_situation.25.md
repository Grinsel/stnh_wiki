# Planetary Populace Assimilation

- **Type:** Event
- **ID:** `sth_borg_situation.25`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.25](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.25)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** Planetary Populace Assimilation (text key `sth_borg_situation.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_borgAssimilation1` ([image](https://www.stnewhorizons.org/pictures/borgAssimilation1.webp))
- **Source file:** `STH_borg_situation_events.txt`

## Description

Assimilation protocol modified, resources focused to prioritise the assimilation of the population of targeted planet.

Input planet for assimilation drive to increase conversion to drone units.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is an Assimilator empire
- Current Situation Approach: Assimilate Targeted Planet populace.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **Any one of:**
        - **Any Owned Pop Group:**
          - Has trait **Partially Assimilated**
        - **Any Owned Pop Group:**
          - **None of these:**
            - Has trait **Partially Assimilated**
            - Has trait **Assimilated**
            - Has trait **Holographic Lifeform**
          - **None of the following:**
            - **The species:**
              - Species flag *"non_corporeal"* is set
          - **None of the following:**
            - **The species:**
              - Species flag *"fluidic_upkeep"* is set
    - Remember this as target *"borg_assimilation_target_1"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **Any one of:**
        - **Any Owned Pop Group:**
          - Has trait **Partially Assimilated**
        - **Any Owned Pop Group:**
          - **None of these:**
            - Has trait **Partially Assimilated**
            - Has trait **Assimilated**
            - Has trait **Holographic Lifeform**
          - **None of the following:**
            - **The species:**
              - Species flag *"non_corporeal"* is set
          - **None of the following:**
            - **The species:**
              - Species flag *"fluidic_upkeep"* is set
      - **Not:** Is the same as Target "borg assimilation target 1"
    - Remember this as target *"borg_assimilation_target_2"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **Any one of:**
        - **Any Owned Pop Group:**
          - Has trait **Partially Assimilated**
        - **Any Owned Pop Group:**
          - **None of these:**
            - Has trait **Partially Assimilated**
            - Has trait **Assimilated**
            - Has trait **Holographic Lifeform**
          - **None of the following:**
            - **The species:**
              - Species flag *"non_corporeal"* is set
          - **None of the following:**
            - **The species:**
              - Species flag *"fluidic_upkeep"* is set
      - **None of these:**
        - Is the same as Target "borg assimilation target 1"
        - Is the same as Target "borg assimilation target 2"
    - Remember this as target *"borg_assimilation_target_3"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **Any one of:**
        - **Any Owned Pop Group:**
          - Has trait **Partially Assimilated**
        - **Any Owned Pop Group:**
          - **None of these:**
            - Has trait **Partially Assimilated**
            - Has trait **Assimilated**
            - Has trait **Holographic Lifeform**
          - **None of the following:**
            - **The species:**
              - Species flag *"non_corporeal"* is set
          - **None of the following:**
            - **The species:**
              - Species flag *"fluidic_upkeep"* is set
      - **None of these:**
        - Is the same as Target "borg assimilation target 1"
        - Is the same as Target "borg assimilation target 2"
        - Is the same as Target "borg assimilation target 3"
    - Remember this as target *"borg_assimilation_target_4"*

## Options (6)

1. \[borg_assimilation_target_1.GetName\].
2. \[borg_assimilation_target_2.GetName\].
3. \[borg_assimilation_target_3.GetName\].
4. \[borg_assimilation_target_4.GetName\].
5. Resume Standard Protocols.
6. Cancel Drive.

## Option 1 of 6: \[borg_assimilation_target_1.GetName\].

Button text key: `sth_borg_situation.25.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Target "borg assimilation target 1" exists

### Effects

- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Borg Assimilation Target Planet Situation
    - **The planet:**
      - Remove planet flag *"borg_assimilation_target_planet_situation"*
  - **Target "borg assimilation target 1":**
    - Set Carrier Flag: Borg Assimilation Target Planet Situation

## Option 2 of 6: \[borg_assimilation_target_2.GetName\].

Button text key: `sth_borg_situation.25.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Target "borg assimilation target 2" exists

### Effects

- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Borg Assimilation Target Planet Situation
    - **The planet:**
      - Remove planet flag *"borg_assimilation_target_planet_situation"*
  - **Target "borg assimilation target 2":**
    - Set Carrier Flag: Borg Assimilation Target Planet Situation

## Option 3 of 6: \[borg_assimilation_target_3.GetName\].

Button text key: `sth_borg_situation.25.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Target "borg assimilation target 3" exists

### Effects

- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Borg Assimilation Target Planet Situation
    - **The planet:**
      - Remove planet flag *"borg_assimilation_target_planet_situation"*
  - **Target "borg assimilation target 3":**
    - Set Carrier Flag: Borg Assimilation Target Planet Situation

## Option 4 of 6: \[borg_assimilation_target_4.GetName\].

Button text key: `sth_borg_situation.25.d`

### Shows if

The option is only shown if:

- **The owner:**
  - Target "borg assimilation target 4" exists

### Effects

- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Borg Assimilation Target Planet Situation
    - **The planet:**
      - Remove planet flag *"borg_assimilation_target_planet_situation"*
  - **Target "borg assimilation target 4":**
    - Set Carrier Flag: Borg Assimilation Target Planet Situation

## Option 5 of 6: Resume Standard Protocols.

Button text key: `sth_borg_situation.25.e`

### Effects

- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Borg Assimilation Target Planet Situation
    - **The planet:**
      - Remove planet flag *"borg_assimilation_target_planet_situation"*
- Set Situation Approach: Resistance is Futile

## Option 6 of 6: Cancel Drive.

Button text key: `sth_borg_situation.25.f`

### Effects

- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Borg Assimilation Target Planet Situation
    - **The planet:**
      - Remove planet flag *"borg_assimilation_target_planet_situation"*
- Set Situation Approach: Resistance is Futile

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
