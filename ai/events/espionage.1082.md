# Suspect Plot Uncovered

- **Type:** Event
- **ID:** `espionage.1082`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1082](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1082)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Suspect Plot Uncovered (text key `espionage.1082.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_decryption` ([image](https://www.stnewhorizons.org/pictures/decryption.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our operatives in the \[insidious_plot_spynetwork.GetName\] have uncovered suspect evidence that the \[insidious_plot_country.GetName\] mean to deceive us in the near future.

We have no exact details of the apparent scheme yet, but it looks to involve manipulating our existing relationships - undermining agreements of trust and our very way of life. Spymaster \[insidious_plot_spymaster.GetName\] advises caution, however, as the ease by which we came across this information is fairly suspect.

**Condition** (this text is used if):

- **Not:** Country flag *"insidious_plot_samecountry"* is set

## Description variant 2 of 2

Our operatives in the \[insidious_plot_spynetwork.GetName\] have uncovered suspect evidence that they mean to launch a deceptive counter-operation against us in the near future.

We have no exact details of the apparent scheme yet, but it looks to involve manipulating our existing relationships - undermining agreements of trust and our very way of life. Spymaster \[insidious_plot_spymaster.GetName\] advises caution, however, as the ease by which we came across this information is fairly suspect.

**Condition** (this text is used if):

- Country flag *"insidious_plot_samecountry"* is set

## Trigger Conditions

The event can only fire if:

- Target "insidious plot country" exists
- Target "insidious plot spynetwork" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "insidious plot spynetwork"
  - **The leader:**
    - Remember this as target *"insidious_plot_spymaster"*

## Options (2)

1. This potential outrage cannot be tolerated.
2. This is likely a ploy. Ignore it.

## Option 1 of 2: This potential outrage cannot be tolerated.

Button text key: `espionage.1082.a`

### Effects

- **If the following is true:**
  - Has Federation: **yes**
  - **Target "insidious plot country":**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation
- **Then do:**
  - **The federation:**
    - -15 Add Cohesion
- **The root scope:**
  - Apply opinion modifier *"opinion_smear_campaign_deceived"* towards Target "insidious plot country"
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 6`
    - `min = 100`
    - `max = 500`
- ***Behind the scenes:***
  - **Target "insidious plot country":**
    - Trigger event [espionage.1085](https://www.stnewhorizons.org/ai/events/espionage.1085.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x3)** if
  - Has Ai Personality: Honorbound Warriors OR Has Ai Personality: Xenophobic Isolationists OR Has Ai Personality: Evangelising Zealots OR Has Ai Personality: Slaving Despots
- **Blocked** if
  - Has Ai Personality: Fanatic Befrienders OR Has Ai Personality: Spiritual Seekers OR Has Ai Personality: Hive Mind OR Has Ai Personality: Peaceful Traders

### Triggers events

- [Implicated in a Plot](https://www.stnewhorizons.org/ai/events/espionage.1085.md) (`espionage.1085`)

## Option 2 of 2: This is likely a ploy. Ignore it.

Button text key: `espionage.1082.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"insidious_plot_samecountry"*

## Triggered By (1)

Events that fire this event:

- [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Implicated in a Plot](https://www.stnewhorizons.org/ai/events/espionage.1085.md) (`espionage.1085`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md)
- depth 2: [Suspect Plot Uncovered](https://www.stnewhorizons.org/ai/events/espionage.1082.md) (`espionage.1082`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
