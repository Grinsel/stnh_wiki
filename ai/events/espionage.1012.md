# Burned Bridges

- **Type:** Event
- **ID:** `espionage.1012`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1012](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Burned Bridges (text key `espionage.1012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have received a rather brusk communiqué from \[disavowed_agent_official.GetName\] of the \[disavowed_agent_country.GetName\]. \[disavowed_agent_official.GetHeSheCap\] claim\[disavowed_agent_official.GetSXX\] to have been approached by someone who had, in turn, identified themself as a former \[root.GetAdj\] spy. The \[disavowed_agent_country.GetAdj\] representative used few words, but keenly expressed their empire's narrow tolerance for 'foreign agents'.

If any part of this message is to be believed, it is likely the disavowed operative has met a fatal end. Either way: this matter carries some diplomatic consequences.

**Condition** (this text is used if):

- Target "disavowed agent official" exists

## Description variant 2 of 2

We have received a rather brusk statement from the \[disavowed_agent_country.GetName\]. They claim to have been approached by a former \[root.GetAdj\] spy, and that we are to be held to account. Furthermore, this individual is set to suffer every punishment their society has set for 'foreign agents'.

If any part of this message is to be believed, it is likely the disavowed operative has met a fatal end. Either way: this matter carries some diplomatic consequences.

**Condition** (this text is used if):

- **Not:** Target "disavowed agent official" exists

## Trigger Conditions

The event can only fire if:

- Target "disavowed agent country" exists
- Event chain *"operative_resurfaces_chain"* is active

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "disavowed agent country":**
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader Class: Official
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader Class: Official
      - Remember this as target *"disavowed_agent_governor"*
  - Apply opinion modifier *"opinion_disavowed_agent_caught"* towards The root scope

## Options (2)

1. Unfortunate.
2. Acknowledged.

## Option 1 of 2: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **Target "disavowed agent country":**
  - Apply opinion modifier *"opinion_disavowed_agent_caught"* towards The root scope

## Option 2 of 2: Acknowledged.

Button text key: `ACKNOWLEDGED`

### Effects

- **Target "disavowed agent country":**
  - Apply opinion modifier *"opinion_disavowed_agent_caught"* towards The root scope

## After Effects

Executed after the player has picked an option (whichever it is):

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
- depth 8: [Burned Bridges](https://www.stnewhorizons.org/ai/events/espionage.1012.md) (`espionage.1012`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
