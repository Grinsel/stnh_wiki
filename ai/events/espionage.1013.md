# Burned Bridges

- **Type:** Event
- **ID:** `espionage.1013`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1013](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Burned Bridges (text key `espionage.1012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description

We have received an unusual statement from the \[disavowed_agent_country.GetName\], claiming they have been approached by a former \[root.GetAdj\] spy. If the message is to be believed, the disavowed operative not only exists, but felt no recourse other than to defect - only to be dismissed outright by \[disavowed_agent_country.GetAdj\] authorities. Or so the message claims.

The \[disavowed_agent_country.GetName\] do not state precisely what their next course of action will be, but such an individual would almost certainly be placed under close observation for as long as they remain there. As a formality, the \[disavowed_agent_country.GetName\] have issued a diplomatic sanction against us for this 'violation of sovereign territory'.

## Trigger Conditions

The event can only fire if:

- Target "disavowed agent country" exists
- Event chain *"operative_resurfaces_chain"* is active

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

### Effects

- **Target "disavowed agent country":**
  - Apply opinion modifier *"opinion_disavowed_agent_caught"* towards The root scope
- End event chain: *"operative_resurfaces_chain"*

## Triggered By (2)

Events that fire this event:

- [`espionage.1010`](https://www.stnewhorizons.org/ai/events/espionage.1010.md) - via its own effects (not a specific option)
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
- depth 7: [`espionage.1010`](https://www.stnewhorizons.org/ai/events/espionage.1010.md)
- depth 8: [Burned Bridges](https://www.stnewhorizons.org/ai/events/espionage.1013.md) (`espionage.1013`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
