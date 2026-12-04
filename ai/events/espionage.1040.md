# A Surprise Catch

- **Type:** Event
- **ID:** `espionage.1040`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1040](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** A Surprise Catch (text key `espionage.1040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Our Spymaster watching over the \[luckycatch_country.GetName\] reports the surprise, successful acquisition of a new Asset - a sympathetic contact who will be of service to our operations as and when we need them.

All efforts have been taken to ensure that this new contact is genuine. Protocols have been established which seek to minimize the risk of potential double agents, for example.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"espionage_caught_spies"* is set
  - Country flag *"espionage_caught_saboteurs"* is set
- **Target "luckycatch country":**
  - Is not a Gestalt Consciousness

## Description variant 2 of 4

Amongst our many clandestine tasks in the \[luckycatch_country.GetName\] is the low-key scouting of potential Assets: any tool we can use to further our efforts amongst the gestalt entity. Our Spymaster reports having just made one such lucky catch.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"espionage_caught_spies"* is set
  - Country flag *"espionage_caught_saboteurs"* is set
- **Target "luckycatch country":**
  - Is a Gestalt Consciousness

## Description variant 3 of 4

We have have trapped a group of \[luckycatch_country.GetAdj\] spies. It seems they were engaged in an operation against us, the details of which are unknown to us yet.

Through our interrogations, however, we have gathered some small amount of Intel on the \[luckycatch_country.GetName\]. Our Spymaster now also has access to a local Asset with which we can press this advantage.

**Condition** (this text is used if):

- Country flag *"espionage_caught_spies"* is set

## Description variant 4 of 4

Our Spymaster in the \[luckycatch_country.GetName\] reports that we have successfully captured a band of saboteurs. Though we were unable to prevent their recent act of aggression against us, our interrogations of the hostile operatives has proven lucrative.

The intelligence we've gathered will not serve us for long, but capturing these saboteurs has granted us an advantage in our own operations against the \[luckycatch_country.GetName\]. Through them, we have secured an Asset to aid us when required.

**Condition** (this text is used if):

- Country flag *"espionage_caught_saboteurs"* is set

## Trigger Conditions

The event can only fire if:

- Requires Nemesis DLC
- Has Active Spynetwork: **yes**
- **Any one of:**
  - **All of:**
    - **None of these:**
      - Country flag *"espionage_caught_spies"* is set
      - Country flag *"espionage_caught_saboteurs"* is set
    - **Any Spynetwork:**
      - **The owner:**
        - Is the same as The root scope
      - Is Spynetwork Level: more than 0
      - **Target:**
        - Country type is **Fail text**
  - **All of:**
    - Country flag *"espionage_caught_spies"* is set OR Country flag *"espionage_caught_saboteurs"* is set
    - The source exists
    - **Any Spynetwork:**
      - **The owner:**
        - Is the same as The root scope
      - Is Spynetwork Level: more than 0
      - **Target:**
        - Is the same as The source
- **Not:** Country flag *"recently_received_espionage_asset"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"espionage_caught_spies"* is set OR Country flag *"espionage_caught_saboteurs"* is set
- **Then do:**
  - **The source:**
    - Remember this as target *"luckycatch_country"*
- **Otherwise:**
  - **Pick a random spy network:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - Is Spynetwork Level: more than 0
      - **Target:**
        - Country type is **Fail text**
    - **Target:**
      - Remember this as target *"luckycatch_country"*

## Options (2)

1. Excellent.
2. Good.

## Option 1 of 2: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *We have acquired a new Asset for our Spy Network in the \[luckycatch_country.GetName\].* (key `espionage.1040.a.tooltip`)

### Shows if

The option is only shown if:

- **The root scope:**
  - **None of these:**
    - Country flag *"espionage_caught_spies"* is set
    - Country flag *"espionage_caught_saboteurs"* is set

### Effects

- ***Behind the scenes:***
  - **Pick a random spy network:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "luckycatch country"
    - **If the following is true:**
      - **Target:**
        - Has authority type **Hive Mind**
    - **Then do:**
      - Espionage Create Asset Hive: **yes**
    - **Otherwise, if:**
      - **Target:**
        - Has authority type **Machine Intelligence**
    - **Then do:**
      - Espionage Create Asset Machine: **yes**
    - **Otherwise:**
      - Espionage Create Asset Regular: **yes**

## Option 2 of 2: Good.

Button text key: `GOOD`

**Tooltip:** *We have acquired a new Asset for our Spy Network in the \[luckycatch_country.GetName\].* (key `espionage.1040.a.tooltip`)

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"espionage_caught_spies"* is set OR Country flag *"espionage_caught_saboteurs"* is set

### Effects

- Gain 10 intel on Target "luckycatch country"
- ***Behind the scenes:***
  - **Pick a random spy network:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "luckycatch country"
    - **If the following is true:**
      - **Target:**
        - Has authority type **Hive Mind**
    - **Then do:**
      - Espionage Create Asset Hive: **yes**
    - **Otherwise, if:**
      - **Target:**
        - Has authority type **Machine Intelligence**
    - **Then do:**
      - Espionage Create Asset Machine: **yes**
    - **Otherwise:**
      - Espionage Create Asset Regular: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"espionage_caught_spies"*
- Remove country flag *"espionage_caught_saboteurs"*
- Set country flag *"recently_received_espionage_asset"* (250 days)

## Triggered By (7)

Events that fire this event:

- [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md) - via its own effects (not a specific option)
- [Contact Lost](https://www.stnewhorizons.org/ai/events/operation.5000.md) (`operation.5000`) - via option 1 "Find our operatives."
- [Multi-Phasic Force Fields](https://www.stnewhorizons.org/ai/events/operation.5016.md) (`operation.5016`) - via its own effects (not a specific option)
- [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`) - via its own effects (not a specific option)
- [Anti-Cloak Equipment Sabotaged at \[target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_operation.2016.md) (`STH_operation.2016`) - via its own effects (not a specific option)
- [\[target_country.GetAdj\] Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2575.md) (`STH_operation.2575`) - via option 2 "Keep at it."
- [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`) <- **this event**

## Flags set by this event

`recently_received_espionage_asset`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
