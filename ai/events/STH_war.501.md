# A call for help

- **Type:** Event
- **ID:** `STH_war.501`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.501](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** A call for help (text key `STH_war.501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_war_events.txt`

## Description

Following the defeat of \[destroyed_fleet.GetName\] our military experts have concluded that the war does not go well for us, recent defeats and an increasing exhaustion at the war have taken a heavy toll on our forces.

Many of our top military brass strongly recommend approaching one of our galactic allies to help ensure we are not defeated by \[war_attacker_country.GetName\].

## Trigger Conditions

The event can only fire if:

- Is at war
- **Not:** Country flag *"war_sos_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"war_sos_cooldown"* (4000 days)
- Set country flag *"war_defender_country"* (30 days)
- Remember this as target *"war_defender_country"*
- **Random Neighbor Country:**
  - **Where:**
    - Is at peace
    - Is a normal country
    - Is Major Country: **yes**
    - Is not an Assimilator
    - Is not a Fallen Empire
    - Is Undine Empire: **no**
    - Has Established Contact: Root
  - Remember this as target *"war_sos_help_1"*
  - Set country flag *"war_sos_help_1"* (30 days)
- **Random Neighbor Country:**
  - **Where:**
    - Is at peace
    - Is a normal country
    - Is not an Assimilator
    - Is not a Fallen Empire
    - Is Undine Empire: **no**
    - Has Established Contact: Root
    - **Not:** Country flag *"war_sos_help_1"* is set
  - Remember this as target *"war_sos_help_2"*
  - Set country flag *"war_sos_help_2"* (30 days)
- **Pick a random country:**
  - **Where:**
    - Is at peace
    - Is a normal country
    - Is not an Assimilator
    - Is not a Fallen Empire
    - Is Undine Empire: **no**
    - Has Established Contact: Root
    - **None of these:**
      - Country flag *"war_sos_help_1"* is set
      - Country flag *"war_sos_help_2"* is set
  - Remember this as target *"war_sos_help_3"*
  - Set country flag *"war_sos_help_3"* (30 days)
- **Pick a random country:**
  - **Where:**
    - Is at peace
    - Is a normal country
    - Is not an Assimilator
    - Is not a Fallen Empire
    - Is Undine Empire: **no**
    - Has Established Contact: Root
    - **None of these:**
      - Country flag *"war_sos_help_1"* is set
      - Country flag *"war_sos_help_2"* is set
      - Country flag *"war_sos_help_3"* is set
  - Remember this as target *"war_sos_help_4"*
  - Set country flag *"war_sos_help_4"* (30 days)

## Options (5)

1. Request aid from \[war_sos_help_1.GetName\].
2. Request aid from \[war_sos_help_2.GetName\].
3. Request aid from \[war_sos_help_3.GetName\].
4. Request aid from \[war_sos_help_4.GetName\].
5. We will win this war without help.

## Option 1 of 5: Request aid from \[war_sos_help_1.GetName\].

Button text key: `STH_war.501.a`

### Requires

The option can only be picked if:

- Target "war sos help 1" exists

### Effects

- Gain Influence -300, Unity -50
- **Pick a random country:**
  - **Where:**
    - Country flag *"war_sos_help_1"* is set
  - Trigger event [STH_war.502](https://www.stnewhorizons.org/ai/events/STH_war.502.md) after 2 days
  - Set country flag *"war_sos_help_country"* (30 days)
  - Remember this as target *"war_sos_help_country"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - **Opinion Level:**
    - Who: Event Target:War Sos Help 1
    - Level: at least good

### Triggers events

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`)

### Flags set

`war_sos_help_country`

## Option 2 of 5: Request aid from \[war_sos_help_2.GetName\].

Button text key: `STH_war.501.b`

### Requires

The option can only be picked if:

- Target "war sos help 2" exists

### Effects

- Gain Influence -300, Unity -50
- **Pick a random country:**
  - **Where:**
    - Country flag *"war_sos_help_2"* is set
  - Trigger event [STH_war.502](https://www.stnewhorizons.org/ai/events/STH_war.502.md) after 2 days
  - Set country flag *"war_sos_help_country"* (30 days)
  - Remember this as target *"war_sos_help_country"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - **Opinion Level:**
    - Who: Event Target:War Sos Help 2
    - Level: at least good

### Triggers events

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`)

### Flags set

`war_sos_help_country`

## Option 3 of 5: Request aid from \[war_sos_help_3.GetName\].

Button text key: `STH_war.501.c`

### Requires

The option can only be picked if:

- Target "war sos help 3" exists

### Effects

- Gain Influence -300, Unity -50
- **Pick a random country:**
  - **Where:**
    - Country flag *"war_sos_help_3"* is set
  - Trigger event [STH_war.502](https://www.stnewhorizons.org/ai/events/STH_war.502.md) after 2 days
  - Set country flag *"war_sos_help_country"* (30 days)
  - Remember this as target *"war_sos_help_country"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - **Opinion Level:**
    - Who: Event Target:War Sos Help 3
    - Level: at least good

### Triggers events

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`)

### Flags set

`war_sos_help_country`

## Option 4 of 5: Request aid from \[war_sos_help_4.GetName\].

Button text key: `STH_war.501.d`

### Requires

The option can only be picked if:

- Target "war sos help 4" exists

### Effects

- Gain Influence -300, Unity -50
- **Pick a random country:**
  - **Where:**
    - Country flag *"war_sos_help_4"* is set
  - Trigger event [STH_war.502](https://www.stnewhorizons.org/ai/events/STH_war.502.md) after 2 days
  - Set country flag *"war_sos_help_country"* (30 days)
  - Remember this as target *"war_sos_help_country"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - **Opinion Level:**
    - Who: Event Target:War Sos Help 4
    - Level: at least good

### Triggers events

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`)

### Flags set

`war_sos_help_country`

## Option 5 of 5: We will win this war without help.

Button text key: `STH_war.501.e`

## Triggered By (1)

Events that fire this event:

- [`STH_war.500`](https://www.stnewhorizons.org/ai/events/STH_war.500.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_war.500`](https://www.stnewhorizons.org/ai/events/STH_war.500.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.500`](https://www.stnewhorizons.org/ai/events/STH_war.500.md)
- depth 1: [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.501.md) (`STH_war.501`) <- **this event**
- depth 2: [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`)
- depth 3: [Aid in our darkest hour](https://www.stnewhorizons.org/ai/events/STH_war.503.md) (`STH_war.503`)
- depth 3: [Abandoned by our neighbours](https://www.stnewhorizons.org/ai/events/STH_war.504.md) (`STH_war.504`)
- depth 3: [\[war_sos_help_country.GetName\] joins the war against us](https://www.stnewhorizons.org/ai/events/STH_war.505.md) (`STH_war.505`)

## Flags set by this event

`war_defender_country`, `war_sos_cooldown`, `war_sos_help_1`, `war_sos_help_2`, `war_sos_help_3`, `war_sos_help_4`, `war_sos_help_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
