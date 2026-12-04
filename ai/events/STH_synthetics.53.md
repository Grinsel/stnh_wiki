# The Day of Judgement

- **Type:** Event
- **ID:** `STH_synthetics.53`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.53](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The Day of Judgement (text key `STH_synthetics.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

I never thought I would see the day, \[la_sirena_crew_leader.GetSpeciesName\] and Android fighting side by side against a common foe. Maybe I was too quick to judge you and all organics. Maybe there is a future where we can work together to make a better world for both of us.

**Condition** (this text is used if):

- Global flag *"sutra_takeover"* is set
- Country flag *"sth_synthetics_endgame_1_no"* is set

## Description variant 2 of 4

The actions you have taken today have gone a long way to repairing the rift between synthetic and organic life and I thank you for your part in this. I see a future between our two worlds and would welcome further talks.

**Condition** (this text is used if):

- **Not:** Global flag *"sutra_takeover"* is set
- Country flag *"sth_synthetics_endgame_1_no"* is set

## Description variant 3 of 4

Despite your actions I cannot stand by and let what has happened here today ever happen again. I do not trust your kind and I must betray you, before you can betray us. I am sorry but I have no other choice, we shall unleash the machines.

**Condition** (this text is used if):

- Global flag *"sutra_takeover"* is set
- Country flag *"sth_synthetics_endgame_1_yes"* is set

## Description variant 4 of 4

I wish it was different, but i know that our kind cannot be trusted, I do this for my children, but I do it with a heavy heart. I have called for the ancient machines.

**Condition** (this text is used if):

- **Not:** Global flag *"sutra_takeover"* is set
- Country flag *"sth_synthetics_endgame_1_yes"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"coppelius_council_pleased"*
- **Randomly choose one of:**
  - **90:**
    - Set country flag *"sth_synthetics_endgame_1_no"*
  - **10:**
    - Set country flag *"sth_synthetics_endgame_1_yes"*

## Options (3)

1. Come out of the shadows and join the galactic community.
2. Reconsider your actions.
3. We will face any threat you can throw at us.

## Option 1 of 3: Come out of the shadows and join the galactic community.

Button text key: `STH_synthetics.53.b`

### Shows if

The option is only shown if:

- Country flag *"sth_synthetics_endgame_1_no"* is set

### Effects

- **Response text:** You are correct, we shall hide here alone no longer. Thank you.
- Colossal Fixed Influence Cost: **yes**
- Set country flag *"coppelius_council_friendship"*
- Trigger event [STH_synthetics.55](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) after 2 days

### Triggers events

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)

### Flags set

`coppelius_council_friendship`

## Option 2 of 3: Reconsider your actions.

Button text key: `STH_synthetics.53.c`

### Shows if

The option is only shown if:

- Country flag *"sth_synthetics_endgame_1_yes"* is set

### Effects

- Gain Engineering Research -5000
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 10`
        - Country flag *"both_daughters_of_data"* is set
      - Trigger event [STH_synthetics.55](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) after 3 days
    - **50:**
      - **Modifier:**
        - `factor = 1.5`
        - Country flag *"la_sirena_crew_backup"* is set
      - **Modifier:**
        - `factor = 2`
        - Global flag *"sutra_takeover"* is set
      - Trigger event [STH_synthetics.56](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) after 3 days

### Triggers events

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`)

## Option 3 of 3: We will face any threat you can throw at us.

Button text key: `STH_synthetics.51.c`

### Shows if

The option is only shown if:

- Country flag *"sth_synthetics_endgame_1_yes"* is set

### Effects

- **Response text:** Then you will die.
- Gain Influence +5000
- Trigger event [STH_synthetics.56](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) after 4 days

### Triggers events

- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`)

## Triggered By (1)

Events that fire this event:

- [`STH_synthetics.50`](https://www.stnewhorizons.org/ai/events/STH_synthetics.50.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`) - from option 1, option 2
- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`) - from option 2, option 3

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.53.md) (`STH_synthetics.53`) <- **this event**

## Flags set by this event

`coppelius_council_friendship`, `coppelius_council_pleased`, `sth_synthetics_endgame_1_no`, `sth_synthetics_endgame_1_yes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
