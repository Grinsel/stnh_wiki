# espionage.1080

- **Type:** Event
- **ID:** `espionage.1080`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1080](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1080)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_espionage_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Active Spynetwork: **yes**
- **Not all of these:**
  - End Game Years Passed: more than 0
  - **Not:** Target "insidious plot country" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "insidious plot country" exists
- **Then do:**
  - **If the following is true:**
    - **Any Spynetwork:**
      - **The owner:**
        - Is the same as The root scope
      - Is Spynetwork Level: more than 0
      - **Target:**
        - Country type is **Fail text**
        - **Not:** Is the same as Target "insidious plot country"
  - **Then do:**
    - **Pick a random spy network:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
        - Is Spynetwork Level: more than 0
        - **Target:**
          - Country type is **Fail text**
          - **Not:** Is the same as Target "insidious plot country"
      - **Target:**
        - Remember this as target *"insidious_plot_spynetwork"*
  - **Otherwise:**
    - Set country flag *"insidious_plot_samecountry"*
- **Otherwise:**
  - **If the following is true:**
    - **Any Spynetwork:**
      - **The owner:**
        - Is the same as The root scope
      - Is Spynetwork Level: fewer than 20
      - Is Spynetwork Level: more than 0
  - **Then do:**
    - **Pick a random spy network:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
        - Is Spynetwork Level: fewer than 20
        - Is Spynetwork Level: more than 0
      - **Target:**
        - Remember this as target *"insidious_plot_spynetwork"*
  - **Otherwise:**
    - **Pick a random spy network:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
        - Is Spynetwork Level: more than 0
      - **Target:**
        - Remember this as target *"insidious_plot_spynetwork"*
  - **If the following is true:**
    - **Target "insidious plot spynetwork":**
      - Has Federation: **yes**
      - **None of the following:**
        - **The root scope:**
          - Has Federation: **yes**
          - **The federation:**
            - Is the same as Target "insidious plot spynetwork.federation"
      - **The federation:**
        - **For any member where:**
          - **Not:** Is the same as Two scopes back
          - Has communications with The root scope
  - **Then do:**
    - **Target "insidious plot spynetwork":**
      - **The federation:**
        - **Random Member:**
          - **Where:**
            - Has communications with The root scope
            - **Not:** Is the same as Two scopes back
          - Remember this as target *"insidious_plot_country"*
  - **Otherwise, if:**
    - **For any playable country where:**
      - **Not:** Is the same as The root scope
      - Has communications with The root scope
      - Is Friendly To: Event Target:Insidious Plot Spynetwork OR Is Protective To: Event Target:Insidious Plot Spynetwork
  - **Then do:**
    - **Random Playable Country:**
      - **Where:**
        - **Not:** Is the same as The root scope
        - Has communications with The root scope
        - Is Friendly To: Event Target:Insidious Plot Spynetwork OR Is Protective To: Event Target:Insidious Plot Spynetwork
      - Remember this as target *"insidious_plot_country"*
  - **Otherwise, if:**
    - **For any playable country where:**
      - Country flag *"espionage_operation_targeted_by"* is set
      - *@root = true*
  - **Then do:**
    - **Random Playable Country:**
      - **Where:**
        - Country flag *"espionage_operation_targeted_by"* is set
        - *@root = true*
      - Remember this as target *"insidious_plot_country"*
  - **Otherwise:**
    - **Random Playable Country:**
      - **Where:**
        - Has communications with The root scope
      - Remember this as target *"insidious_plot_country"*
  - **If the following is true:**
    - **Target "insidious plot country":**
      - Is the same as Target "insidious plot spynetwork"
  - **Then do:**
    - Set country flag *"insidious_plot_samecountry"*
- **Randomly choose one of:**
  - **9:**
    - **Modifier:**
      - `factor = 1.2`
      - Country flag *"espionage_operation_targeted_by"* is set
      - *@event_target = true*
      - `insidious_plot_country = true`
    - Trigger event [espionage.1081](https://www.stnewhorizons.org/ai/events/espionage.1081.md)
  - **1:**
    - **Modifier:**
      - `factor = 9`
      - **The root scope:**
        - **Relative Encryption Decryption:**
          - **Target:** event_target:insidious_plot_spynetwork
          - Value: more than 1.3
      - **The root scope:**
        - **Relative Encryption Decryption:**
          - **Target:** event_target:insidious_plot_spynetwork
          - Value: fewer than 1.5
    - **Modifier:**
      - `factor = 18`
      - **The root scope:**
        - **Relative Encryption Decryption:**
          - **Target:** event_target:insidious_plot_spynetwork
          - Value: at least 1.5
    - **Modifier:**
      - `factor = 0`
      - **None of the following:**
        - **The root scope:**
          - **Any Spynetwork:**
            - **Target:**
              - Is the same as Target "insidious plot spynetwork"
            - Is Spynetwork Level: more than 0
            - The leader exists
    - Trigger event [espionage.1082](https://www.stnewhorizons.org/ai/events/espionage.1082.md)

## Triggered By (2)

Events that fire this event:

- [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`) - via option 1 "Excellent."
- [Operative Defects](https://www.stnewhorizons.org/ai/events/operation.5045.md) (`operation.5045`) - via option 1 "So be it.", option 2 "Get your house in order, \[from.spynetwork.leader.GetName\]!"

## Triggers (2)

Events this event fires:

- [Insidious Plot Uncovered](https://www.stnewhorizons.org/ai/events/espionage.1081.md) (`espionage.1081`) - from the event's own effects (not a specific option)
- [Suspect Plot Uncovered](https://www.stnewhorizons.org/ai/events/espionage.1082.md) (`espionage.1082`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md) <- **this event**

## Flags set by this event

`insidious_plot_samecountry`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
