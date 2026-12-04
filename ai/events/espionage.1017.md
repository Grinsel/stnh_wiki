# The Phantom Operative

- **Type:** Event
- **ID:** `espionage.1017`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1017](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1017)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** The Phantom Operative (text key `espionage.1017.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description

The clandestine strike team we sent into the \[disavowed_agent_country.GetName\] have returned with great haste. It seems there never was a disavowed operative. Instead what the team found was subtle evidence of a plot to expose our clandestine operations.

Perhaps this was a scheme intended to further \[disavowed_agent_country.GetAdj\] goals; perhaps an external body sought to meddle in our affairs. In either case: our containment measures were aborted just in time to avoid exposing our intelligence operations, past or present.

## Trigger Conditions

The event can only fire if:

- Target "disavowed agent country" exists
- Event chain *"operative_resurfaces_chain"* is active

## Options (1)

1. A lucky dodge.

## Option 1 of 1: A lucky dodge.

Button text key: `espionage.1017.a`

### Effects

- **If the following is true:**
  - **Target "disavowed agent country":**
    - Has Active Spynetwork: **yes**
- **Then do:**
  - **Pick a random spy network:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "disavowed agent country"
    - **The leader:**
      - Gain trait: **Meticulous**
- End event chain: *"operative_resurfaces_chain"*

## Triggered By (2)

Events that fire this event:

- [`espionage.1015`](https://www.stnewhorizons.org/ai/events/espionage.1015.md) - via its own effects (not a specific option)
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
- depth 7: [The Phantom Operative](https://www.stnewhorizons.org/ai/events/espionage.1017.md) (`espionage.1017`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
