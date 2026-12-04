# An Operative Resurfaces

- **Type:** Event
- **ID:** `espionage.1001`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1001](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** An Operative Resurfaces (text key `espionage.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A long-expired set of covert codes has just been re-activated. They are linked to Operations we previously carried out in the \[disavowed_agent_country.GetName\], from where it would seem a former operative is trying to report back in.

The message is light on details, but the code carries markers which signify intelligence on key political figures in a foreign empire.

Our security advisors confirm that the codes were valid until quite recently, but their expiry means such codes are open to compromise by foreign powers. There's no telling if the operative or their message are genuine.

**Condition** (this text is used if):

- Has Active Spynetwork: **yes**

## Description variant 2 of 2

A long-expired set of covert codes has just been re-activated. They are linked to Operations we previously carried out in the \[disavowed_agent_country.GetName\], from where it would seem a former operative is trying to report back in.

The message is light on details, but the code carries markers which signify intelligence on key political figures in a foreign empire.

The operative had been declared lost, and as such our security advisors advise extreme caution. Expired codes - and perhaps even lost operatives - are assumed to be already compromised.

**Condition** (this text is used if):

- Has Active Spynetwork: **no**

## Trigger Conditions

The event can only fire if:

- Target "disavowed agent country" exists

## Options (2)

1. Former agents are to be disavowed. Ignore this.
2. Ready an extraction team.

## Option 1 of 2: Former agents are to be disavowed. Ignore this.

Button text key: `espionage.1001.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [espionage.1005](https://www.stnewhorizons.org/ai/events/espionage.1005.md) after 20 days (random delay up to 5 days)

### Triggers events

- [An Insistent Former Operative](https://www.stnewhorizons.org/ai/events/espionage.1005.md) (`espionage.1005`)

## Option 2 of 2: Ready an extraction team.

Button text key: `espionage.1001.b`

### Shows if

The option is only shown if:

- Has Active Spynetwork: **yes**
- **Any Spynetwork:**
  - **The owner:**
    - Is the same as The root scope
  - **Target:**
    - Is the same as Target "disavowed agent country"

### Effects

- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "disavowed agent country"
  - -10 Add Spy Network Level
- ***Behind the scenes:***
  - Trigger event [espionage.1020](https://www.stnewhorizons.org/ai/events/espionage.1020.md) after 30 days (random delay up to 5 days)

### Triggers events

- [`espionage.1020`](https://www.stnewhorizons.org/ai/events/espionage.1020.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Begin event chain:**
  - Event Chain: Operative Resurfaces Chain
  - **Target:** root
- ***Behind the scenes:***
  - Trigger event [espionage.1025](https://www.stnewhorizons.org/ai/events/espionage.1025.md) after 1080 days

## Triggered By (1)

Events that fire this event:

- [`espionage.1000`](https://www.stnewhorizons.org/ai/events/espionage.1000.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [An Insistent Former Operative](https://www.stnewhorizons.org/ai/events/espionage.1005.md) (`espionage.1005`) - from option 1
- [`espionage.1020`](https://www.stnewhorizons.org/ai/events/espionage.1020.md) - from option 2
- [`espionage.1025`](https://www.stnewhorizons.org/ai/events/espionage.1025.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 4: [`espionage.1000`](https://www.stnewhorizons.org/ai/events/espionage.1000.md)
- depth 5: [An Operative Resurfaces](https://www.stnewhorizons.org/ai/events/espionage.1001.md) (`espionage.1001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
