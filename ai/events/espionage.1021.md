# Disavowed Operative Returned

- **Type:** Event
- **ID:** `espionage.1021`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1021](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Disavowed Operative Returned (text key `espionage.1021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description

Our once-disavowed operative has made it back to \[root.GetAdj\] space. This \[disavowed_agent_country.GetAdj\] individual - who identified \[disavowed_operative.GetHimselfHerself\] as \[disavowed_operative.GetName\] - appears nervous and relieved, but has cleared all security verification. The debriefing has been described as arduous, but the information has proven to be useful - we have now gained access to a valuable Asset.

With the matter now resolved, \[disavowed_operative.GetName\]'s shaky disavowal will be renewed. Having confirmed that \[disavowed_operative.GetHeShe\] \[disavowed_operative.GetIsAre\] no longer missing in action, our current operatives can ensure that this time, the disavowal will stick.

## Trigger Conditions

The event can only fire if:

- Target "disavowed agent country" exists
- Event chain *"operative_resurfaces_chain"* is active

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: General
  - Species: Event Target:Disavowed Agent Country.Species
  - Name:
  - +2 Skill
  - **Effect:**
    - +68 Set Age
    - Remember this as target *"disavowed_operative"*
    - Exile leader as: disavowed_operative
- **Randomly choose one of:**
  - **2:**
    - Set country flag *"disavowed_agent_attache"*
  - **1:**
    - Set country flag *"disavowed_agent_economist"*
    - **Modifier:**
      - `factor = 2`
      - **Target "disavowed agent country":**
        - Is a Megacorp
  - **1:**
    - Set country flag *"disavowed_agent_officer"*
    - **Modifier:**
      - `factor = 2`
      - **Target "disavowed agent country":**
        - Is Militarist
  - **1:**
    - Set country flag *"disavowed_agent_scientist"*
    - **Modifier:**
      - `factor = 2`
      - **Target "disavowed agent country":**
        - Is Materialist

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Disavowed Agent Attache:**
    - **Pick a random spy network:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
        - **Target:**
          - Is the same as Target "disavowed agent country"
      - **Create espionage asset:**
        - Type: Attache
  - **Disavowed Agent Economist:**
    - **Pick a random spy network:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
        - **Target:**
          - Is the same as Target "disavowed agent country"
      - **Create espionage asset:**
        - Type: Economist
  - **Disavowed Agent Officer:**
    - **Pick a random spy network:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
        - **Target:**
          - Is the same as Target "disavowed agent country"
      - **Create espionage asset:**
        - Type: Junior Officer
  - **Disavowed Agent Scientist:**
    - **Pick a random spy network:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
        - **Target:**
          - Is the same as Target "disavowed agent country"
      - **Create espionage asset:**
        - Type: Scientist
- End event chain: *"operative_resurfaces_chain"*

## Triggered By (1)

Events that fire this event:

- [`espionage.1020`](https://www.stnewhorizons.org/ai/events/espionage.1020.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 4: [`espionage.1000`](https://www.stnewhorizons.org/ai/events/espionage.1000.md)
- depth 5: [An Operative Resurfaces](https://www.stnewhorizons.org/ai/events/espionage.1001.md) (`espionage.1001`)
- depth 6: [`espionage.1020`](https://www.stnewhorizons.org/ai/events/espionage.1020.md)
- depth 7: [Disavowed Operative Returned](https://www.stnewhorizons.org/ai/events/espionage.1021.md) (`espionage.1021`) <- **this event**

## Flags set by this event

`disavowed_agent_attache`, `disavowed_agent_economist`, `disavowed_agent_officer`, `disavowed_agent_scientist`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
