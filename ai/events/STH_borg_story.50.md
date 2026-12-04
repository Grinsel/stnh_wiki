# Assimilation Target Identified

- **Type:** Event
- **ID:** `STH_borg_story.50`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.50](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Assimilation Target Identified (text key `STH_borg_story.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Warning: Detection of species with abnormal resistance coefficient confirmed. Potential threat to Collective acknowledged. Engaging strategic response algorithms. Analyzing...

Recommendation: Direct assault on species homeworld by a Class 5 tactical vessel offers optimal probability of successful neutralization. All secondary and tertiary resource nodes will be adapted for the construction of the required asset. Vessel will be configured for long range interstellar combat and planetary assault.

Choose priority target.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- **Any one of:**
  - Is player-controlled
  - Country flag *"stnh_borg_campaign_launch"* is set
  - **Not:** Global flag *"sth_borg_cooldown_on"* is set
- **Not:** Country flag *"borg_invasion_cooldown"* is set
- Owned planets: at least 5
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 200
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 63
- **For any relation where:**
  - **Any one of:**
    - **Has Opinion Modifier:**
      - Who: Event Target:BorgCollective
      - Modifier: Hostile Presence Detected
    - Country flag *"the_borg_have_noticed_us"* is set
    - Owned planets: more than 5
    - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>=":"equivalent"}}\]
  - **Not:** Is at war with The root scope
  - **None of these:**
    - Is Borg Empire: **yes**
    - Is Undine Empire: **yes**
    - Country flag *"defeated_borg"* is set
    - Country flag *"recent_borg_target"* is set
    - Country flag *"lost_homeworld_to_borg"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"stnh_borg_campaign_launch"*
- Set global flag *"borg_359_event"*
- **Pick a random country:**
  - **Where:**
    - Owned planets: more than 0
    - Is at peace
    - **Any one of:**
      - **Has Opinion Modifier:**
        - Who: Event Target:BorgCollective
        - Modifier: Hostile Presence Detected
      - Country flag *"the_borg_have_noticed_us"* is set
      - Owned planets: more than 5
      - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>=":"equivalent"}}\]
    - **Not:** Is at war with The root scope
    - Is player-controlled
    - **None of these:**
      - Is the same as The root scope
      - Country flag *"recent_borg_target"* is set
      - Country flag *"borg_target_2"* is set
      - Country flag *"borg_target_3"* is set
      - Country flag *"borg_target_4"* is set
      - Country flag *"defeated_borg"* is set
      - Country flag *"lost_homeworld_to_borg"* is set
      - Is Borg Empire: **yes**
      - Is Undine Empire: **yes**
  - Set country flag *"borg_target_1"* (20 days)
  - Remember this as target *"borg_target_name_1"*
  - *Log: "Borg Target - \[borg_target_name_1.GetName\] (Player)"*
- **Pick a random country:**
  - **Where:**
    - Owned planets: more than 5
    - Is at peace
    - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>=":"equivalent"}}\]
    - **Not:** Is at war with The root scope
    - Is AI-controlled
    - Has Established Contact: Root
    - **None of these:**
      - Is the same as The root scope
      - Country flag *"recent_borg_target"* is set
      - Country flag *"borg_target_1"* is set
      - Country flag *"borg_target_3"* is set
      - Country flag *"borg_target_4"* is set
      - Country flag *"defeated_borg"* is set
      - Country flag *"lost_homeworld_to_borg"* is set
      - Is Borg Empire: **yes**
      - Is Undine Empire: **yes**
  - Set country flag *"borg_target_2"* (20 days)
  - Remember this as target *"borg_target_name_2"*
  - *Log: "Borg Target - \[borg_target_name_2.GetName\]"*
- **Pick a random country:**
  - **Where:**
    - Owned planets: more than 5
    - Is at peace
    - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>=":"equivalent"}}\]
    - **Not:** Is at war with The root scope
    - Is AI-controlled
    - Has Established Contact: Root
    - **None of these:**
      - Is the same as The root scope
      - Country flag *"recent_borg_target"* is set
      - Country flag *"borg_target_1"* is set
      - Country flag *"borg_target_2"* is set
      - Country flag *"borg_target_4"* is set
      - Country flag *"defeated_borg"* is set
      - Country flag *"lost_homeworld_to_borg"* is set
      - Is Borg Empire: **yes**
      - Is Undine Empire: **yes**
  - Set country flag *"borg_target_3"* (20 days)
  - Remember this as target *"borg_target_name_3"*
  - *Log: "Borg Target - \[borg_target_name_3.GetName\]"*
- **Pick a random country:**
  - **Where:**
    - Owned planets: more than 2
    - Is at peace
    - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>=":"inferior"}}\]
    - **Not:** Is at war with The root scope
    - Is AI-controlled
    - Has Established Contact: Root
    - **None of these:**
      - Is the same as The root scope
      - Country flag *"recent_borg_target"* is set
      - Country flag *"borg_target_1"* is set
      - Country flag *"borg_target_2"* is set
      - Country flag *"borg_target_3"* is set
      - Country flag *"defeated_borg"* is set
      - Country flag *"lost_homeworld_to_borg"* is set
      - Is Borg Empire: **yes**
      - Is Undine Empire: **yes**
  - Set country flag *"borg_target_4"* (20 days)
  - Remember this as target *"borg_target_name_4"*
  - *Log: "Borg Target - \[borg_target_name_4.GetName\]"*

## Options (5)

1. Assimilate \[borg_target_name_1.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_1.capital_scope.GetName\]. (Player Empire)
2. Assimilate \[borg_target_name_2.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_2.capital_scope.GetName\].
3. Assimilate \[borg_target_name_3.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_3.capital_scope.GetName\].
4. Assimilate \[borg_target_name_4.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_4.capital_scope.GetName\].
5. Abort Operation.

## Option 1 of 5: Assimilate \[borg_target_name_1.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_1.capital_scope.GetName\]. (Player Empire)

Button text key: `STH_borg_story.50.a`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"borg_target_1"* is set

### Effects

- Set country flag *"borg_invasion_cooldown"* (10000 days)
- **Target "borg target name 1":**
  - Set country flag *"recent_borg_target"* (8000 days)
  - Set country flag *"borg_chosen_target"* (20 days)
  - Apply modifier **"Borg Attention"** for 1080 days
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Trigger event [STH_borg.1024](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) after 1 days
  - *Log: "Borg Target - \[borg_target_name_1.GetName\]"*
- ***Behind the scenes:***
  - Trigger event [STH_borg_story.51](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **Less likely (x0.5)** if
  - **For any country where:**
    - Country flag *"borg_target_1"* is set
    - Country flag *"previous_borg_victim"* is set
- **More likely (x10)** if
  - **For any country where:**
    - **Has Opinion Modifier:**
      - Who: Event Target:BorgCollective
      - Modifier: Hostile Presence Detected
- **More likely (x1000)** if
  - **For any country where:**
    - Country flag *"the_borg_have_noticed_us"* is set

### Triggers events

- [Borg Threat](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) (`STH_borg.1024`)
- [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)

### Flags set

`borg_chosen_target`, `borg_invasion_cooldown`, `recent_borg_target`

## Option 2 of 5: Assimilate \[borg_target_name_2.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_2.capital_scope.GetName\].

Button text key: `STH_borg_story.50.b`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"borg_target_2"* is set

### Effects

- Set country flag *"borg_invasion_cooldown"* (9000 days)
- **Target "borg target name 2":**
  - Set country flag *"recent_borg_target"* (8000 days)
  - Set country flag *"borg_chosen_target"* (20 days)
  - Apply modifier **"Borg Attention"** for 1080 days
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Trigger event [STH_borg.1024](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) after 1 days
  - *Log: "Borg Target - \[borg_target_name_2.GetName\]"*
- ***Behind the scenes:***
  - Trigger event [STH_borg_story.51](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Less likely (x0.5)** if
  - **For any country where:**
    - Country flag *"borg_target_2"* is set
    - Country flag *"previous_borg_victim"* is set
- **More likely (x2)** if
  - **For any country where:**
    - **Has Opinion Modifier:**
      - Who: Event Target:BorgCollective
      - Modifier: Hostile Presence Detected

### Triggers events

- [Borg Threat](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) (`STH_borg.1024`)
- [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)

### Flags set

`borg_chosen_target`, `borg_invasion_cooldown`, `recent_borg_target`

## Option 3 of 5: Assimilate \[borg_target_name_3.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_3.capital_scope.GetName\].

Button text key: `STH_borg_story.50.c`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"borg_target_3"* is set

### Effects

- Set country flag *"borg_invasion_cooldown"* (9000 days)
- **Target "borg target name 3":**
  - Set country flag *"recent_borg_target"* (8000 days)
  - Set country flag *"borg_chosen_target"* (20 days)
  - Apply modifier **"Borg Attention"** for 1080 days
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Trigger event [STH_borg.1024](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) after 1 days
  - *Log: "Borg Target - \[borg_target_name_3.GetName\]"*
- ***Behind the scenes:***
  - Trigger event [STH_borg_story.51](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - **For any country where:**
    - Country flag *"borg_target_3"* is set
    - Country flag *"previous_borg_victim"* is set
- **More likely (x2)** if
  - **For any country where:**
    - **Has Opinion Modifier:**
      - Who: Event Target:BorgCollective
      - Modifier: Hostile Presence Detected

### Triggers events

- [Borg Threat](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) (`STH_borg.1024`)
- [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)

### Flags set

`borg_chosen_target`, `borg_invasion_cooldown`, `recent_borg_target`

## Option 4 of 5: Assimilate \[borg_target_name_4.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_4.capital_scope.GetName\].

Button text key: `STH_borg_story.50.d`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"borg_target_4"* is set

### Effects

- Set country flag *"borg_invasion_cooldown"* (9000 days)
- **Target "borg target name 4":**
  - Set country flag *"recent_borg_target"* (8000 days)
  - Set country flag *"borg_chosen_target"* (20 days)
  - Apply modifier **"Borg Attention"** for 1080 days
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Trigger event [STH_borg.1024](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) after 1 days
  - *Log: "Borg Target - \[borg_target_name_4.GetName\]"*
- ***Behind the scenes:***
  - Trigger event [STH_borg_story.51](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Less likely (x0.5)** if
  - **For any country where:**
    - Country flag *"borg_target_4"* is set
    - Country flag *"previous_borg_victim"* is set
- **More likely (x2)** if
  - **For any country where:**
    - **Has Opinion Modifier:**
      - Who: Event Target:BorgCollective
      - Modifier: Hostile Presence Detected

### Triggers events

- [Borg Threat](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) (`STH_borg.1024`)
- [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)

### Flags set

`borg_chosen_target`, `borg_invasion_cooldown`, `recent_borg_target`

## Option 5 of 5: Abort Operation.

Button text key: `STH_borg_story.50.e`

### Effects

- Set country flag *"borg_invasion_cooldown"* (720 days)
- *Log: "Borg Target - None"*

### Flags set

`borg_invasion_cooldown`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (5)

Events that fire this event:

- [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md) - via its own effects (not a specific option)
- [`STH_fix.4`](https://www.stnewhorizons.org/ai/events/STH_fix.4.md) - via its own effects (not a specific option)
- [Let Sleeping Borg Lie](https://www.stnewhorizons.org/ai/events/STH_prodigy.83.md) (`STH_prodigy.83`) - via option 1 "Understood."
- [Let Sleeping Borg Lie](https://www.stnewhorizons.org/ai/events/STH_prodigy.84.md) (`STH_prodigy.84`) - via option 1 "Resistance is Futile."
- [Let Sleeping Borg Lie](https://www.stnewhorizons.org/ai/events/STH_prodigy.87.md) (`STH_prodigy.87`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [Borg Threat](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) (`STH_borg.1024`) - from option 1, option 2, option 3, option 4
- [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`) <- **this event**

## Flags set by this event

`borg_359_event`, `borg_chosen_target`, `borg_invasion_cooldown`, `borg_target_1`, `borg_target_2`, `borg_target_3`, `borg_target_4`, `recent_borg_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
