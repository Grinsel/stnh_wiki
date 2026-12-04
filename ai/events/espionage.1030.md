# Hiding in Vivid Sight

- **Type:** Event
- **ID:** `espionage.1030`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1030](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Hiding in Vivid Sight (text key `espionage.1030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description

Some of the operatives we control in the \[vividsight_country.GetName\] are beginning to draw unusual amounts of attention; they are regarded as somehow... attractive?

We have no reason to believe their cover identities are in jeopardy, but their growing notoriety and influence put strain on the deniability of our Spy Network.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Country flag *"vividsight_recent"* is set
- Is a Gestalt Consciousness
- Has Spynetwork: **yes**
- **Any Spynetwork:**
  - **The owner:**
    - Is the same as The root scope
  - Is Spynetwork Level: more than 0
  - **Target:**
    - Country type is **Fail text**
    - Is not a Gestalt Consciousness

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - Is Spynetwork Level: more than 0
    - **Target:**
      - Country type is **Fail text**
      - Is not a Gestalt Consciousness
  - **Target:**
    - Remember this as target *"vividsight_country"*
- Set country flag *"vividsight_recent"* (28800 days)
- **Randomly choose one of:**
  - **1:**
    - Set country flag *"vividsight_10yr"*
  - **1:**
    - Set country flag *"vividsight_9yr"*
  - **1:**
    - Set country flag *"vividsight_7yr"*
  - **2:**
    - Set country flag *"vividsight_4yr"*

## Options (2)

1. This could be advantageous, if managed well.
2. This will not do. Arrange for 'adjustments'.

## Option 1 of 2: This could be advantageous, if managed well.

Button text key: `espionage.1030.a`

### Effects

- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "vividsight country"
  - **If the following is true:**
    - **The root scope:**
      - Country flag *"vividsight_10yr"* is set
  - **Then do:**
    - -5 Add Spy Network Level
    - Apply modifier **"Influential Operatives"** for 3460 days
  - **Otherwise, if:**
    - **The root scope:**
      - Country flag *"vividsight_9yr"* is set
  - **Then do:**
    - -5 Add Spy Network Level
    - Apply modifier **"Influential Operatives"** for 3210 days
  - **Otherwise, if:**
    - **The root scope:**
      - Country flag *"vividsight_7yr"* is set
  - **Then do:**
    - -5 Add Spy Network Level
    - Apply modifier **"Influential Operatives"** for 2490 days
  - **Otherwise:**
    - -5 Add Spy Network Level
    - Apply modifier **"Influential Operatives"** for 1480 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Option 2 of 2: This will not do. Arrange for 'adjustments'.

Button text: This will not do. Arrange for 'adjustments'. (key `espionage.1030.b.hive`)

This button text is used if:

- Has authority type **Hive Mind**

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 600

### Effects

- **The root scope:**
  - Large Fixed Energy Cost: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`

## Triggered By (1)

Events that fire this event:

- [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 4: [Hiding in Vivid Sight](https://www.stnewhorizons.org/ai/events/espionage.1030.md) (`espionage.1030`) <- **this event**

## Flags set by this event

`vividsight_10yr`, `vividsight_4yr`, `vividsight_7yr`, `vividsight_9yr`, `vividsight_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
