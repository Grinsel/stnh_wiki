# Branch Office Removed!

- **Type:** Event
- **ID:** `STH_operation.3024`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3024](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3024)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Branch Office Removed! (text key `STH_operation.3024.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:corp_planet_target`
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[from.GetName\] has shut down our corporate offices on \[corp_planet_target.GetName\]. Without a binding commercial treaty, our activities have few legal protections in the \[from.GetAdj\] territories, leaving us with little recourse to prevent the expulsion of our employees.

**Condition** (this text is used if):

- Is not a Criminal Syndicate

## Description variant 2 of 2

The \[from.GetName\] have conducted a surprise raid on our branch office on \[corp_planet_target.GetName\], arresting many of our local mob bosses and scattering the rest of the network. Our influence on the \[corp_planet_target.GetPlanetMoon\] has been broken.

**Condition** (this text is used if):

- Is a Criminal Syndicate

## Trigger Conditions

The event can only fire if:

- The source exists
- Target "corp planet target" exists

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
    - Set country flag *"espionage_caught_spies"* (20 days)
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

1. Terrible news...

## Option 1 of 1: Terrible news...

Button text key: `TERRIBLE`

## Triggered By (1)

Events that fire this event:

- [Remove Criminal Organsation](https://www.stnewhorizons.org/ai/events/STH_operation.3023.md) (`STH_operation.3023`) - via option 1 "Excellent.", option 2 "Buy their cooperation.", option 3 "Leave it to Operative.", option 4 "Leave it to Operative."

## Triggers (1)

Events this event fires:

- [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`) <- **this event**

## Flags set by this event

`espionage_caught_spies`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
