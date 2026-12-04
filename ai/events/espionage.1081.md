# Insidious Plot Uncovered

- **Type:** Event
- **ID:** `espionage.1081`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1081](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1081)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Insidious Plot Uncovered (text key `espionage.1081.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_decryption` ([image](https://www.stnewhorizons.org/pictures/decryption.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our operatives in the \[insidious_plot_spynetwork.GetName\] have uncovered something unusual: credible hints that the \[insidious_plot_country.GetName\] are plotting to deceive us! We have no exact details of the apparent scheme yet, but it's said to involve manipulation of our existing relationships - undermining agreements of trust and our very way of life.

Quite how this information came to be known by the \[insidious_plot_spynetwork.GetSpeciesName\] is unclear. Our own operatives' efforts to tail suspected \[insidious_plot_spynetwork.GetAdj\] intelligence operatives seem to have paid off, though. If this intelligence is genuine, the \[insidious_plot_spynetwork.GetSpeciesName\] may just have done the hard work of gathering it for us.

**Condition** (this text is used if):

- **None of these:**
  - Is Unfriendly: **yes**
  - Country flag *"insidious_plot_samecountry"* is set

## Description variant 2 of 3

Our operatives in the \[insidious_plot_spynetwork.GetName\] have uncovered rumors that the \[insidious_plot_country.GetName\] are plotting to deceive us. We have no exact details of their apparent scheme yet, but it seems set to try and undermine us and our way of life.

Quite how this information came to be known by the \[insidious_plot_spynetwork.GetSpeciesName\] is unclear. Our own operatives' efforts to tail suspected \[insidious_plot_spynetwork.GetAdj\] intelligence operatives seem to have paid off, though. If this intelligence is genuine, the \[insidious_plot_spynetwork.GetSpeciesName\] may just have done the hard work of gathering it for us.

**Condition** (this text is used if):

- Is Unfriendly:
- **Not:** Country flag *"insidious_plot_samecountry"* is set

## Description variant 3 of 3

Our operatives in the \[insidious_plot_spynetwork.GetName\] have uncovered credible rumors of a local plot against us. It seems their \[insidious_plot_country.GetAdj\] counterparts are somewhat careless about their own operational secrecy.

We have no exact details for their apparent scheme yet, but it's said to involve a manipulation of our existing relationships - undermining agreements of trust and our very way of life.

**Condition** (this text is used if):

- Country flag *"insidious_plot_samecountry"* is set

## Trigger Conditions

The event can only fire if:

- Target "insidious plot country" exists
- Target "insidious plot spynetwork" exists

## Options (2)

1. Those fiends!
2. Disconcerting.

## Option 1 of 2: Those fiends!

Button text: Those fiends! (key `espionage.1081.a`)

This button text is used if:

- **None of these:**
  - Is Unfriendly: **yes**

### Effects

- **If the following is true:**
  - Has Federation: **yes**
  - **Target "insidious plot country":**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation
- **Then do:**
  - **The federation:**
    - -30 Add Cohesion
- Apply opinion modifier *"opinion_smear_campaign_deceived"* towards Target "insidious plot country"
- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 100`
  - `max = 500`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x8)** if
  - Has Ai Personality: Honorbound Warriors OR Has Ai Personality: Xenophobic Isolationists OR Has Ai Personality: Evangelising Zealots OR Has Ai Personality: Slaving Despots
- **Blocked** if
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 10
  - Has Ai Personality: Fanatic Befrienders OR Has Ai Personality: Spiritual Seekers OR Has Ai Personality: Hive Mind OR Has Ai Personality: Peaceful Traders

## Option 2 of 2: Disconcerting.

Button text key: `DISCONCERTING`

### Requires

The option can only be picked if:

- **The root scope:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 10

### Shows if

The option is only shown if:

- **Any one of:**
  - Has Ai Personality: Fanatic Befrienders
  - Has Ai Personality: Spiritual Seekers
  - Has Ai Personality: Hive Mind
  - Has Ai Personality: Peaceful Traders
  - **Target "insidious plot country":**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation

### Effects

- **The root scope:**
  - Gain Influence -10
  - Apply opinion modifier *"opinion_smear_campaign_deceived"* towards Target "insidious plot country"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"insidious_plot_samecountry"*
- **Target "insidious plot country":**
  - Trigger event [espionage.1085](https://www.stnewhorizons.org/ai/events/espionage.1085.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Implicated in a Plot](https://www.stnewhorizons.org/ai/events/espionage.1085.md) (`espionage.1085`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md)
- depth 2: [Insidious Plot Uncovered](https://www.stnewhorizons.org/ai/events/espionage.1081.md) (`espionage.1081`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
