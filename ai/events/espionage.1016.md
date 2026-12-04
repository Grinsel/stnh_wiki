# Final Disavowal

- **Type:** Event
- **ID:** `espionage.1016`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1016](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Final Disavowal (text key `espionage.1016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our security advisors report an end to any threat which may have been posed by our former operative in the \[disavowed_agent_country.GetName\]. A specially-chosen task force was able to confirm the existence of this individual - before swiftly ending it. However, no one can be certain if this was a genuine operative, or part of a \[disavowed_agent_country.GetAdj\] ploy.

Either way: both the operative's existence and the information they claimed to hold have now been put safely beyond the reach of either empire.

**Condition** (this text is used if):

- Has Active Spynetwork: **yes**

## Description variant 2 of 2

The former operative who had attempted to regain contact from within the \[disavowed_agent_country.GetName\] has been cleanly dealt with. A specially-chosen task force was able to confirm the existence of this individual - before swiftly ending it. However, no one can be certain if this was a genuine operative, or part of a \[disavowed_agent_country.GetAdj\] ploy.

Either way: both the operative's existence and the information they claimed to hold have now been put safely beyond the reach of either empire.

**Condition** (this text is used if):

- Has Active Spynetwork: **no**

## Trigger Conditions

The event can only fire if:

- Target "disavowed agent country" exists
- Event chain *"operative_resurfaces_chain"* is active

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `ACKNOWLEDGED`

### Effects

- End event chain: *"operative_resurfaces_chain"*

## Triggered By (1)

Events that fire this event:

- [`espionage.1015`](https://www.stnewhorizons.org/ai/events/espionage.1015.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 4: [`espionage.1000`](https://www.stnewhorizons.org/ai/events/espionage.1000.md)
- depth 5: [An Operative Resurfaces](https://www.stnewhorizons.org/ai/events/espionage.1001.md) (`espionage.1001`)
- depth 6: [An Insistent Former Operative](https://www.stnewhorizons.org/ai/events/espionage.1005.md) (`espionage.1005`)
- depth 7: [`espionage.1015`](https://www.stnewhorizons.org/ai/events/espionage.1015.md)
- depth 8: [Final Disavowal](https://www.stnewhorizons.org/ai/events/espionage.1016.md) (`espionage.1016`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
