# Anti-Cloak Equipment Sabotaged at \[target.GetName\]

- **Type:** Event
- **ID:** `STH_operation.2016`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2016](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Anti-Cloak Equipment Sabotaged at \[target.GetName\] (text key `STH_operation.2016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:sabotaged_starbase`
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_operation_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Foreign intruders have violated our borders in the \[sabotaged_starbase_system.GetName\] system, destroying the anti-cloak defenses of the \[sabotaged_starbase.GetName\] facility. These saboteurs appear to have been acting on behalf of a foreign power; our counter-espionage forces are on red alert to try and capture these operatives.

**Condition** (this text is used if):

- Is Xenophobe

## Description variant 2 of 3

Unknown forces have struck at the \[sabotaged_starbase_system.GetName\] system, wrecking the ability for \[sabotaged_starbase.GetName\] to detect cloaked vessels.

Our security forces suggests this is likely the work of foreign actors, rather than any home-grown threat. We have increased security around the affected region of space in the hopes of capturing these operatives.

**Condition** (this text is used if):

- Is not Xenophobe
- Is not a Gestalt Consciousness

## Description variant 3 of 3

A foreign entity has breached our borders in the \[sabotaged_starbase_system.GetName\] system and has wantonly disrupted the anti-cloaking defences of \[sabotaged_starbase.GetName\] facility. We cannot yet ascertain how these saboteurs gained entry so effectively, however we have increased our internal security in direct response.

**Condition** (this text is used if):

- Is a Gestalt Consciousness

## Trigger Conditions

The event can only fire if:

- The source exists
- Target "sabotaged starbase" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **1:**
    - **Modifier:**
      - `factor = 0`
      - **Any one of:**
        - **None of the following:**
          - **Any Spynetwork:**
            - **The owner:**
              - Is the same as The root scope
            - **Target:**
              - Is the same as The source
        - Country flag *"recently_received_espionage_asset"* is set
    - **Modifier:**
      - `factor = 3`
      - **Relative Encryption Decryption:**
        - **Target:** from
        - Value: more than 0.8
      - **Relative Encryption Decryption:**
        - **Target:** from
        - Value: fewer than 1.6
    - **Modifier:**
      - `factor = 10`
      - **Relative Encryption Decryption:**
        - **Target:** from
        - Value: at least 1.6
    - Set country flag *"espionage_caught_saboteurs"* (20 days)
    - **If the following is true:**
      - **Any Spynetwork:**
        - **The owner:**
          - Is the same as The root scope
        - **Target:**
          - Is the same as The source
        - Is Spynetwork Level: more than 5
      - **Not:** Country flag *"recently_received_espionage_asset"* is set
    - **Then do:**
      - Trigger event [espionage.1040](https://www.stnewhorizons.org/ai/events/espionage.1040.md) after 15 days
  - **9:**

## Options (1)

1. An appalling act.

## Option 1 of 1: An appalling act.

Button text: An appalling act. (key `APPALLING`)

This button text is used if:

- Is Xenophobe OR Is a Gestalt Consciousness

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove Sabotage Starbase Flag: **yes**

## Triggered By (1)

Events that fire this event:

- [\[fromfrom.GetName\] Starbase Cloak Detection Sabotaged](https://www.stnewhorizons.org/ai/events/STH_operation.2014.md) (`STH_operation.2014`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Anti-Cloak Equipment Sabotaged at \[target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_operation.2016.md) (`STH_operation.2016`) <- **this event**

## Flags set by this event

`espionage_caught_saboteurs`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
