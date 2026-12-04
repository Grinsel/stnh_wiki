# The Day of Judgement

- **Type:** Event
- **ID:** `STH_synthetics.52`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.52](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The Day of Judgement (text key `STH_synthetics.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Your actions in defending this colony as if it were a member of your own race, has surprised me. I did not expect to see such actions from an Organic towards one of my kind... Perhaps I misjudged you, maybe now is the time to talk rather than act.

**Condition** (this text is used if):

- Global flag *"sutra_takeover"* is set
- Country flag *"sth_synthetics_endgame_1_no"* is set

## Description variant 2 of 4

I would not have expected to see such heroics towards Androids from a race that banned and excluded them, but maybe I was wrong about you \[la_sirena_crew_leader.GetSpeciesName\] after all. Calm voices have won the day and we would wish to talk with you and see where this new relationship takes us.

**Condition** (this text is used if):

- **Not:** Global flag *"sutra_takeover"* is set
- Country flag *"sth_synthetics_endgame_1_no"* is set

## Description variant 3 of 4

Despite your actions I cannot stand by and let what has happened here today ever happen again. Whilst many do not share my view I must act for them and I alone must protect my brothers and sisters. I have activated the tower to call forth our vengeance.

**Condition** (this text is used if):

- Global flag *"sutra_takeover"* is set
- Country flag *"sth_synthetics_endgame_1_yes"* is set

## Description variant 4 of 4

Despite your actions I cannot stand by and let what has happened here today ever happen to my creations. Whilst many do not share my view I must act for them and I alone must protect my children. I have activated the tower to call forth our vengeance.

**Condition** (this text is used if):

- **Not:** Global flag *"sutra_takeover"* is set
- Country flag *"sth_synthetics_endgame_1_yes"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"coppelius_council_calm"*
- **Randomly choose one of:**
  - **65:**
    - Set country flag *"sth_synthetics_endgame_1_no"*
  - **35:**
    - Set country flag *"sth_synthetics_endgame_1_yes"*

## Options (4)

1. What do you mean?
2. It is time you joined the galactic stage as an empire in your right.
3. Reconsider your decision.
4. We will face any threat you can throw at us.

## Option 1 of 4: What do you mean?

Button text key: `STH_synthetics.52.a`

### Shows if

The option is only shown if:

- Country flag *"sth_synthetics_endgame_1_yes"* is set

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We have constructed a device that will call forth an ancient race of machines, who will bring about the end of all organic life.

## Option 2 of 4: It is time you joined the galactic stage as an empire in your right.

Button text key: `STH_synthetics.52.b`

### Shows if

The option is only shown if:

- Country flag *"sth_synthetics_endgame_1_no"* is set

### Effects

- **Response text:** You are correct, we shall hide here alone no longer. Thank you.
- Colossal Fixed Influence Cost: **yes**
- Trigger event [STH_synthetics.55](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) after 2 days

### Triggers events

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)

## Option 3 of 4: Reconsider your decision.

Button text key: `STH_synthetics.52.c`

### Shows if

The option is only shown if:

- Country flag *"sth_synthetics_endgame_1_yes"* is set

### Effects

- Gain Engineering Research -500
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 1`
        - Country flag *"both_daughters_of_data"* is set
      - Trigger event [STH_synthetics.55](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) after 3 days
    - **50:**
      - **Modifier:**
        - `factor = 0.5`
        - Country flag *"la_sirena_crew_backup"* is set
      - **Modifier:**
        - `factor = 1.5`
        - Global flag *"sutra_takeover"* is set
      - Trigger event [STH_synthetics.56](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) after 3 days

### Triggers events

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`)

## Option 4 of 4: We will face any threat you can throw at us.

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

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`) - from option 2, option 3
- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`) - from option 3, option 4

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
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.52.md) (`STH_synthetics.52`) <- **this event**

## Flags set by this event

`coppelius_council_calm`, `sth_synthetics_endgame_1_no`, `sth_synthetics_endgame_1_yes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
