# An Insistent Former Operative

- **Type:** Event
- **ID:** `espionage.1005`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1005](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** An Insistent Former Operative (text key `espionage.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description

We've received another encrypted message from within the \[disavowed_agent_country.GetName\], employing a different cipher this time. Our supposed, once-lost operative claims that the knowledge they hold puts their life at extreme risk. They say that if we do not extract and debrief them, they must consider defecting.

## Trigger Conditions

The event can only fire if:

- Target "disavowed agent country" exists
- Event chain *"operative_resurfaces_chain"* is active

## Options (3)

1. An empty and suspicious threat. Continue to ignore.
2. Fine. Ready an extraction team.
3. Eliminate this 'operative'.

## Option 1 of 3: An empty and suspicious threat. Continue to ignore.

Button text key: `espionage.1005.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [espionage.1010](https://www.stnewhorizons.org/ai/events/espionage.1010.md) after 80 days

### Triggers events

- [`espionage.1010`](https://www.stnewhorizons.org/ai/events/espionage.1010.md)

## Option 2 of 3: Fine. Ready an extraction team.

Button text key: `espionage.1005.b`

### Shows if

The option is only shown if:

- **Target "disavowed agent country":**
  - Has Active Spynetwork: **yes**

### Effects

- ***Behind the scenes:***
  - **Pick a random spy network:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "disavowed agent country"
    - -10 Add Spy Network Level
  - Trigger event [espionage.1020](https://www.stnewhorizons.org/ai/events/espionage.1020.md) after 90 days

### Triggers events

- [`espionage.1020`](https://www.stnewhorizons.org/ai/events/espionage.1020.md)

## Option 3 of 3: Eliminate this 'operative'.

Button text key: `espionage.1005.c`

### Shows if

The option is only shown if:

- **Target "disavowed agent country":**
  - **Not:** Has Closed Borders: Root

### Effects

- ***Behind the scenes:***
  - Trigger event [espionage.1015](https://www.stnewhorizons.org/ai/events/espionage.1015.md) after 80 days

### Triggers events

- [`espionage.1015`](https://www.stnewhorizons.org/ai/events/espionage.1015.md)

## Triggered By (1)

Events that fire this event:

- [An Operative Resurfaces](https://www.stnewhorizons.org/ai/events/espionage.1001.md) (`espionage.1001`) - via option 1 "Former agents are to be disavowed. Ignore this."

## Triggers (3)

Events this event fires:

- [`espionage.1010`](https://www.stnewhorizons.org/ai/events/espionage.1010.md) - from option 1
- [`espionage.1015`](https://www.stnewhorizons.org/ai/events/espionage.1015.md) - from option 3
- [`espionage.1020`](https://www.stnewhorizons.org/ai/events/espionage.1020.md) - from option 2

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 4: [`espionage.1000`](https://www.stnewhorizons.org/ai/events/espionage.1000.md)
- depth 5: [An Operative Resurfaces](https://www.stnewhorizons.org/ai/events/espionage.1001.md) (`espionage.1001`)
- depth 6: [An Insistent Former Operative](https://www.stnewhorizons.org/ai/events/espionage.1005.md) (`espionage.1005`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
