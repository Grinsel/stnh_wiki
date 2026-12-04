# Hostile Infiltration Detected

- **Type:** Event
- **ID:** `espionage.1070`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1070](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1070)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Hostile Infiltration Detected (text key `espionage.1070.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cover_blown` ([image](https://www.stnewhorizons.org/pictures/cover_blown.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Our Encryption measures have caught a band of dangerous infiltrators. These would-be hostiles appear to be working on behalf of the \[hostile_infiltration_country.GetName\], on a scheme which would have cost many \[root.species.GetAdj\] lives and caused us significant damage.

We have managed to decrypt various materials they were carrying, however none lays out the full scope of their plans against us; nor are we able to say with certainty what their next move may be. Our Intel gains are therefore relatively small.

We must carefully consider how to respond. We may wish to keep quiet about our own capabilities, feigning ignorance in front of our other galactic neighbors. We would, however, also be justified in publicly denouncing this planned act of violence against us.

**Condition** (this text is used if):

- Country flag *"hostile_infiltrator_identified"* is set
- *@from = true*
- **None of these:**
  - Is Unfriendly: **yes**
  - Is Xenophobe

## Description variant 2 of 4

Our Encryption measures have caught a band of dangerous infiltrators. These would-be hostiles appear to be working on behalf of the \[hostile_infiltration_country.GetName\], on a scheme which would have cost many \[root.species.GetAdj\] lives and caused us significant damage.

Amongst the materials we forcibly extracted from them were a number of communication logs, which we have managed to decrypt. None describes the full scope of their plans against us; \[hostile_infiltration_country.GetAdj\] security seems at least capable enough to yield only patchy Intel to us. Everything else we may extract from them is deemed unreliable information.

Despite the justified outrage we may wish to express, we would be wise to consider our response. We could keep quiet about our own Encryption skill, feigning ineptitude in front of our enemies. Were we to expose the \[hostile_infiltration_country.GetName\] for this planned act of violence against us, however, we might find those enemies even regarding us with sympathy.

**Condition** (this text is used if):

- Country flag *"hostile_infiltrator_identified"* is set
- *@from = true*
- Is Unfriendly: OR Is Xenophobe

## Description variant 3 of 4

Our Encryption measures have caught a band of anonymous, yet deadly infiltrators. They claim various allegiances, none of which we could hope to verify.

These \[hostile_infiltration_country.species.GetName\]-looking operatives were carrying various incriminating items, some of which we were easily able to decrypt. We suspect, however, that these items are a fabricated distraction or ruse. These spies may indeed be working for the \[hostile_infiltration_country.GetName\], but the evidence is inconclusive.

It may be worthwhile keeping a closer watch on the \[hostile_infiltration_country.GetName\], just in case. However, it may also benefit us to keep quiet and not let slip the comparative weakness of our own security.

**Condition** (this text is used if):

- **None of the following:**
  - Country flag *"hostile_infiltrator_identified"* is set
  - *@from = true*
- **None of these:**
  - Is Unfriendly: **yes**
  - Is Xenophobe

## Description variant 4 of 4

Our Encryption measures have caught a band of anonymous, yet deadly infiltrators. Even under interrogation they claim various allegiances, none of which we could hope to verify.

These \[hostile_infiltration_country.species.GetName\]-looking operatives were carrying various incriminating items, some of which we were easily able to decrypt. We suspect, however, that these items are a fabricated distraction or ruse. These spies may indeed be working for the \[hostile_infiltration_country.GetName\], but the evidence is inconclusive.

We could retaliate against the \[hostile_infiltration_country.GetName\] - such action may even be deemed justified by others. However, it's possible this entire incident is a clever lure, put in place to distract us from our true enemies.

**Condition** (this text is used if):

- **None of the following:**
  - Country flag *"hostile_infiltrator_identified"* is set
  - *@from = true*
- Is Unfriendly: OR Is Xenophobe

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "hostile infiltration country" exists
- **Then do:**
  - Set country flag *"hostile_infiltrator_identified"*
  - *@from = true*
- **Otherwise:**
  - **If the following is true:**
    - **The root scope:**
      - **Relative Encryption Decryption:**
        - **Target:** from
        - Value: more than 1.5
  - **Then do:**
    - Set country flag *"hostile_infiltrator_identified"*
    - *@from = true*
    - **The source:**
      - Remember this as target *"hostile_infiltration_country"*
  - **Otherwise:**
    - **If the following is true:**
      - **For any playable country where:**
        - Has communications with The root scope
        - **Not:** Is Friendly To: Root
    - **Then do:**
      - **Random Playable Country:**
        - **Where:**
          - Has communications with The root scope
          - **Not:** Is Friendly To: Root
        - Remember this as target *"hostile_infiltration_country"*
    - **Otherwise:**
      - **Random Playable Country:**
        - **Where:**
          - Has communications with The root scope
        - Remember this as target *"hostile_infiltration_country"*

## Options (5)

1. Maintain a quiet watch.
2. The galaxy shall hear of this!
3. Let them buy our silence in this matter.
4. We shall bide our time.
5. Somebody must be held accountable.

## Option 1 of 5: Maintain a quiet watch.

Button text key: `espionage.1070.a`

### Shows if

The option is only shown if:

- Country flag *"hostile_infiltrator_identified"* is set
- *@from = true*

### Effects

- **Add Intel Report:**
  - Category: Military
  - +1 Level
  - `days = 200`
  - Who: Event Target:Hostile Infiltration Country
- **If the following is true:**
  - Requires Nemesis DLC
  - **Any Spynetwork:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "hostile infiltration country"
- **Then do:**
  - **Pick a random spy network:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "hostile infiltration country"
    - **If the following is true:**
      - **Target:**
        - Is a Hive Mind
    - **Then do:**
      - Espionage Create Asset Hive: **yes**
    - **Otherwise, if:**
      - **Target:**
        - Is a Machine Empire
    - **Then do:**
      - Espionage Create Asset Machine: **yes**
    - **Otherwise:**
      - Espionage Create Asset Regular: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x5)** if
  - **Target "hostile infiltration country":**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation

## Option 2 of 5: The galaxy shall hear of this!

Button text key: `espionage.1070.b`

**Tooltip:** *The \[hostile_infiltration_country.GetName\] will be informed that we caught their operatives.* (key `espionage.1070.b.tooltip`)

### Shows if

The option is only shown if:

- Country flag *"hostile_infiltrator_identified"* is set
- *@from = true*

### Effects

- Small Fixed Influence Reward: **yes**
- **The root scope:**
  - Apply opinion modifier *"opinion_smear_campaign_espionage"* towards Target "hostile infiltration country"
- **If the following is true:**
  - **Target "hostile infiltration country":**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation
- **Then do:**
  - **The federation:**
    - -50 Add Cohesion
- **Add Intel Report:**
  - Category: Military
  - +1 Level
  - `days = 200`
  - Who: Event Target:Hostile Infiltration Country
- ***Behind the scenes:***
  - **Target "hostile infiltration country":**
    - Trigger event [espionage.1072](https://www.stnewhorizons.org/ai/events/espionage.1072.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x5)** if
  - **Any one of:**
    - Has Ai Personality: Xenophobic Isolationists
    - **Target "hostile infiltration country":**
      - Is Rival: Root

### Triggers events

- [Allegations of Espionage](https://www.stnewhorizons.org/ai/events/espionage.1072.md) (`espionage.1072`)

## Option 3 of 5: Let them buy our silence in this matter.

Button text key: `espionage.1070.e`

### Requires

The option can only be picked if:

- **The source:**
  - Is Unfriendly:

### Shows if

The option is only shown if:

- Country flag *"hostile_infiltrator_identified"* is set
- *@from = true*
- Requires Nemesis DLC
- Has Spynetwork: **yes**
- **Any Spynetwork:**
  - **The owner:**
    - Is the same as The root scope
  - **Target:**
    - Is the same as Target "hostile infiltration country"
  - Has Espionage Asset Diplomacy: **yes**

### Effects

- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "hostile infiltration country"
  - Destroy Espionage Asset Diplomacy: **yes**
- **Add Favors:**
  - **Target:** from
  - `value = 2`
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [espionage.1073](https://www.stnewhorizons.org/ai/events/espionage.1073.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Extorted for Espionage](https://www.stnewhorizons.org/ai/events/espionage.1073.md) (`espionage.1073`)

## Option 4 of 5: We shall bide our time.

Button text key: `espionage.1070.c`

### Shows if

The option is only shown if:

- **None of the following:**
  - Country flag *"hostile_infiltrator_identified"* is set
  - *@from = true*

### Effects

- **Add Intel Report:**
  - Category: Military
  - +1 Level
  - `days = 100`
  - Who: Event Target:Hostile Infiltration Country

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 4`
- **More likely (x3)** if
  - **Target "hostile infiltration country":**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation

## Option 5 of 5: Somebody must be held accountable.

Button text key: `espionage.1070.d`

**Tooltip:** *The \[hostile_infiltration_country.GetName\] will be informed that we caught their operatives.* (key `espionage.1070.b.tooltip`)

### Shows if

The option is only shown if:

- **None of the following:**
  - Country flag *"hostile_infiltrator_identified"* is set
  - *@from = true*

### Effects

- Tiny Fixed Influence Reward: **yes**
- **The root scope:**
  - Apply opinion modifier *"opinion_smear_campaign_espionage"* towards Target "hostile infiltration country"
- **If the following is true:**
  - **Target "hostile infiltration country":**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation
- **Then do:**
  - **The federation:**
    - -20 Add Cohesion
- **Add Intel Report:**
  - Category: Military
  - +1 Level
  - `days = 100`
  - Who: Event Target:Hostile Infiltration Country
- ***Behind the scenes:***
  - **If the following is true:**
    - **Target "hostile infiltration country":**
      - Is the same as The source
  - **Then do:**
    - **The source:**
      - Trigger event [espionage.1071](https://www.stnewhorizons.org/ai/events/espionage.1071.md) after 1 days
  - **Otherwise:**
    - **Target "hostile infiltration country":**
      - Trigger event [espionage.1072](https://www.stnewhorizons.org/ai/events/espionage.1072.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x5)** if
  - **Any one of:**
    - Has Ai Personality: Xenophobic Isolationists
    - **Target "hostile infiltration country":**
      - Is Rival: Root

### Triggers events

- [No Longer Covert](https://www.stnewhorizons.org/ai/events/espionage.1071.md) (`espionage.1071`)
- [Allegations of Espionage](https://www.stnewhorizons.org/ai/events/espionage.1072.md) (`espionage.1072`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"hostile_infiltrator_identified"*
- *@from = true*

## Triggered By (4)

Events that fire this event:

- [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`) - via option 1 "Excellent."
- [Snuffed Out](https://www.stnewhorizons.org/ai/events/operation.5035.md) (`operation.5035`) - via option 1 "Make it so.", option 2 "Disavow."
- [Operative Defects](https://www.stnewhorizons.org/ai/events/operation.5045.md) (`operation.5045`) - via option 1 "So be it.", option 2 "Get your house in order, \[from.spynetwork.leader.GetName\]!"
- [Grisly Countermeasures](https://www.stnewhorizons.org/ai/events/operation.5050.md) (`operation.5050`) - via option 3 "Disavow."

## Triggers (3)

Events this event fires:

- [No Longer Covert](https://www.stnewhorizons.org/ai/events/espionage.1071.md) (`espionage.1071`) - from option 5
- [Allegations of Espionage](https://www.stnewhorizons.org/ai/events/espionage.1072.md) (`espionage.1072`) - from option 2, option 5
- [Extorted for Espionage](https://www.stnewhorizons.org/ai/events/espionage.1073.md) (`espionage.1073`) - from option 3

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`) <- **this event**

## Flags set by this event

`hostile_infiltrator_identified`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
