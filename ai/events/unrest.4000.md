# Unrest: Organized Resistance

- **Type:** Event
- **ID:** `unrest.4000`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4000](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4000)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Unrest: Organized Resistance (text key `unrest.4000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_alien_propaganda` ([image](https://www.stnewhorizons.org/pictures/alien_propaganda.webp))
- **Source file:** `unrest_events.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

Rebellious elements on \[Target.GetName\] now form an increasingly organized resistance, led by an elusive cadre of \[rebellion_species.GetAdj\] dissidents. Fortunately, it seems their propaganda has not struck a cord elsewhere, and at present the unrest is localized on that colony.

**Condition** (this text is used if):

- **Not:** Target "join revolt planet" exists
- **The owner:**
  - Is not a Gestalt Consciousness
- **Not:** Has Situation Flag: Slave Revolt

## Description variant 2 of 8

Rebellious elements on \[Target.GetName\] now form an increasingly organized resistance, led by an elusive cadre of \[rebellion_species.GetAdj\] dissidents. Even worse: their dastardly propaganda seems to have struck a cord, and their struggles have inspired dissidents on \[join_revolt_planet.GetName\] and other nearby colonies to launch copycat movements. If we cannot take control of the situation, we may soon have a widespread revolt on our hands.

**Condition** (this text is used if):

- Target "join revolt planet" exists
- **The owner:**
  - Is not a Gestalt Consciousness
- **Not:** Has Situation Flag: Slave Revolt

## Description variant 3 of 8

Rebellious slaves on \[Target.GetName\] now form an increasingly organized resistance, led by an elusive cadre of \[rebellion_species.GetAdj\] escapees. Fortunately, it seems their example has not inspired any imitators, and at present slave populations on other colonies remain suitably downtrodden.

**Condition** (this text is used if):

- **Not:** Target "join revolt planet" exists
- **The owner:**
  - Is not a Gestalt Consciousness
- Has Situation Flag: Slave Revolt

## Description variant 4 of 8

Rebellious slaves on \[Target.GetName\] now form an increasingly organized resistance, led by an elusive cadre of \[rebellion_species.GetAdj\] escapees. Even worse: their dastardly propaganda seems to have struck a cord, and their struggles have inspired slaves on \[join_revolt_planet.GetName\] and other nearby colonies to launch copycat movements. If we cannot take control of the situation, we may soon have a widespread revolt on our hands.

**Condition** (this text is used if):

- Target "join revolt planet" exists
- **The owner:**
  - Is not a Gestalt Consciousness
- Has Situation Flag: Slave Revolt

## Description variant 5 of 8

Divergent elements on \[Target.GetName\] are becoming ever more effective in resisting our commands. Alarmingly, the drones on the world have started to have conversations separate from the primary mind. If this keeps happening they might form a splinter consciousness, separate from us. Fortunately, it seems we have managed to contain this deviancy to the colony, and no other planetary entities are set to join them, should they succeed.

**Condition** (this text is used if):

- **Not:** Target "join revolt planet" exists
- **The owner:**
  - Is a Gestalt Consciousness
- **Target "rebellion species":**
  - Has trait **Hive-Minded** OR Has trait **Machine**

## Description variant 6 of 8

Divergent elements on \[Target.GetName\] are becoming ever more effective in resisting our commands. It seems they may soon realize their aims to establish a \[rebellion_species.GetAdj\] entity outside of our control. Even worse: \[join_revolt_planet.GetName\] and other nearby colonies appear set to join them, should they succeed. If we are unable to regain control of the situation, our \[Owner.GetGovernmentName\] may soon suffer a significant rupture.

**Condition** (this text is used if):

- Target "join revolt planet" exists
- **The owner:**
  - Is a Gestalt Consciousness
- **Target "rebellion species":**
  - Has trait **Hive-Minded** OR Has trait **Machine**

## Description variant 7 of 8

Rebellious individualistic life forms designated as \[rebellion_species.GetNamePlural\] on \[Target.GetName\] now form an increasingly organized resistance in their opposition to our \[Owner.GetGovernmentName\]. Fortunately, it seems their dissent has not spread further, and at present the unrest is localized on that colony.

**Condition** (this text is used if):

- **Not:** Target "join revolt planet" exists
- **The owner:**
  - Is a Gestalt Consciousness
- **Target "rebellion species":**
  - **None of these:**
    - Has trait **Hive-Minded**
    - Has trait **Machine**

## Description variant 8 of 8

Rebellious individualistic life forms designated as \[rebellion_species.GetNamePlural\] on \[Target.GetName\] now form an increasingly organized resistance in their opposition to our \[Owner.GetGovernmentName\]. Even worse: \[join_revolt_planet.GetName\] and other nearby \[rebellion_species.GetAdj\]-populated colonies appear set to join them, should they succeed. If we are unable to regain control of the situation, our \[Owner.GetGovernmentName\] may soon suffer a significant rupture.

**Condition** (this text is used if):

- Target "join revolt planet" exists
- **The owner:**
  - Is a Gestalt Consciousness
- **Target "rebellion species":**
  - **None of these:**
    - Has trait **Hive-Minded**
    - Has trait **Machine**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Deduce Planetary Separatism Species: **yes**
- **The owner:**
  - **For every owned planet:**
    - Remove modifier **"Spreading Turbulence"**
  - **For every owned planet:**
    - **Where:**
      - Planet Stability: fewer than 35
      - **None of the following:**
        - **The star system:**
          - Is the same as The root scope -> Target -> The star system
      - **Distance:**
        - Source: Root.Target
        - +6 Max Jumps
      - **Pop Amount Percentage:**
        - Percentage: at least 0.2
        - **Where:**
          - Is the same species as Target "rebellion species"
    - Apply modifier **"Spreading Turbulence"** for 10 years, clear_on_owner_change: yes
    - Remember this as target *"join_revolt_planet"*

## Options (2)

1. This cannot be permitted.
2. We shall nip this in the bud.

## Option 1 of 2: This cannot be permitted.

Button text key: `unrest.4000.A`

### Shows if

The option is only shown if:

- Target "join revolt planet" exists

### Effects

- **The owner:**
  - *The following colonies will additionally join the revolt:*
  - **Owned Planet List Tooltip:**
    - **Where:**
      - Has active modifier **Spreading Turbulence**

## Option 2 of 2: We shall nip this in the bud.

Button text key: `unrest.4000.B`

### Shows if

The option is only shown if:

- **Not:** Target "join revolt planet" exists

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
