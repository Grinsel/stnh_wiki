# It's a Ploy!

- **Type:** Event
- **ID:** `espionage.1022`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1022](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** It's a Ploy! (text key `espionage.1022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description

It appears we acted too hastily in trying to extract our supposed, disavowed operative. We have entirely lost contact with the team of operatives we dispatched to the \[disavowed_agent_country.GetName\]. We now suspect that the operative never existed.

All operatives who were associated with this endeavor have been disavowed. As a result, our ability to conduct further operations in the \[disavowed_agent_country.GetName\] will be restricted for a time as the Spy Network recovers.

## Trigger Conditions

The event can only fire if:

- Target "disavowed agent country" exists
- Event chain *"operative_resurfaces_chain"* is active

## Options (1)

1. This does not bode well.

## Option 1 of 1: This does not bode well.

Button text key: `espionage.1022.a`

### Effects

- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "disavowed agent country"
  - -15 Add Spy Network Level
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Gain trait: **Paranoid**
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
- depth 7: [It's a Ploy!](https://www.stnewhorizons.org/ai/events/espionage.1022.md) (`espionage.1022`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
