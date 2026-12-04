# The Day of Judgement

- **Type:** Event
- **ID:** `STH_synthetics.51`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.51](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The Day of Judgement (text key `STH_synthetics.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[la_sirena_crew_leader.GetName\], look at the destruction to our home, look at what you organics have done. My people will never be free of the violence and evil that your kind brings upon us. Our anger burns hot and we will be avenged, even as we speak we prepare to unleash the protector of all machine kind.

**Condition** (this text is used if):

- Global flag *"sutra_takeover"* is set

## Description variant 2 of 2

\[la_sirena_crew_leader.GetName\], look at the destruction to our home, look at what you organics have done. My children will never be free of the violence and evil that your kind brings upon us. Our anger burns hot and we will never know peace as long as the tyranny of our kind continues to exist. I do this for my children, we shall unless our the machines.

**Condition** (this text is used if):

- **Not:** Global flag *"sutra_takeover"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"coppelius_council_angry"*
- **Randomly choose one of:**
  - **100:**
    - Set country flag *"sth_synthetics_endgame_1_yes"*

## Options (4)

1. What do you mean?
2. Attempt to persuade the Androids against the plan.
3. We will face any threat you can throw at us.
4. Do this and we will destroy you.

## Option 1 of 4: What do you mean?

Button text key: `STH_synthetics.51.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We have constructed a device that will call forth an ancient race of machines, who will bring about the end of all organic life.

## Option 2 of 4: Attempt to persuade the Androids against the plan.

Button text key: `STH_synthetics.51.b`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 500

### Effects

- **Response text:** hmm.
- Colossal Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 3`
        - Country flag *"both_daughters_of_data"* is set
      - **Modifier:**
        - `factor = 1`
        - Set variable *"la_sirena_crew"* = \[object Object\]
      - **Modifier:**
        - `factor = 3`
        - **For any owned leader where:**
          - Leader flag *"jeanlucPicard"* is set
          - Has trait **Loyal Leader**
      - Trigger event [STH_synthetics.55](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) after 3 days
    - **30:**
      - **Modifier:**
        - `factor = 0.5`
        - Country flag *"both_daughters_of_data"* is set
      - **Modifier:**
        - `factor = 1`
        - Global flag *"sutra_takeover"* is set
      - Trigger event [STH_synthetics.56](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) after 3 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    random_list = {
        10 = {
            modifier = {
                factor = 3
                has_country_flag = both_daughters_of_data
            }
            modifier = {
                factor = 1
                check_variable = {
                    which = la_sirena_crew
                    value > 2
                }
            }
            modifier = {
                factor = 3
                any_owned_leader = {
                    has_leader_flag = jeanlucPicard
                    has_trait = leader_trait_loyal
                }
            }
            country_event = {
                id = STH_synthetics.55
                days = 3
            }
        }
        30 = {
            modifier = {
                factor = 0.5
                has_country_flag = both_daughters_of_data
            }
            modifier = {
                factor = 1
                has_global_flag = sutra_takeover
            }
            country_event = {
                id = STH_synthetics.56
                days = 3
            }
        }
    }
}
```

### Triggers events

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`)

## Option 3 of 4: We will face any threat you can throw at us.

Button text key: `STH_synthetics.51.c`

### Effects

- **Response text:** Then you will die.
- Gain Influence +5000
- Trigger event [STH_synthetics.56](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) after 4 days

### Triggers events

- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`)

## Option 4 of 4: Do this and we will destroy you.

Button text key: `STH_synthetics.51.d`

### Shows if

The option is only shown if:

- Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Authoritarian** ethic OR Has **Militarist** ethic

### Effects

- Medium Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 3`
        - Country flag *"la_sirena_crew_backup"* is set
      - **Modifier:**
        - `factor = 1`
        - Set variable *"la_sirena_crew"* = \[object Object\]
      - **Modifier:**
        - `factor = 1`
        - Country flag *"la_sirena_good"* is set
      - Trigger event [STH_synthetics.55](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) after 3 days
    - **30:**
      - **Modifier:**
        - `factor = 0.5`
        - Country flag *"la_sirena_crew_backup"* is set
      - **Modifier:**
        - `factor = 1.5`
        - Global flag *"sutra_takeover"* is set
      - Trigger event [STH_synthetics.56](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) after 3 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    random_list = {
        10 = {
            modifier = {
                factor = 3
                has_country_flag = la_sirena_crew_backup
            }
            modifier = {
                factor = 1
                check_variable = {
                    which = la_sirena_crew
                    value > 3
                }
            }
            modifier = {
                factor = 1
                has_country_flag = la_sirena_good
            }
            country_event = {
                id = STH_synthetics.55
                days = 3
            }
        }
        30 = {
            modifier = {
                factor = 0.5
                has_country_flag = la_sirena_crew_backup
            }
            modifier = {
                factor = 1.5
                has_global_flag = sutra_takeover
            }
            country_event = {
                id = STH_synthetics.56
                days = 3
            }
        }
    }
}
```

### Triggers events

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`)

## Triggered By (2)

Events that fire this event:

- [`STH_synthetics.49`](https://www.stnewhorizons.org/ai/events/STH_synthetics.49.md) - via its own effects (not a specific option)
- [`STH_synthetics.50`](https://www.stnewhorizons.org/ai/events/STH_synthetics.50.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`) - from option 2, option 4
- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`) - from option 2, option 3, option 4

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
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) (`STH_synthetics.51`) <- **this event**

## Flags set by this event

`coppelius_council_angry`, `sth_synthetics_endgame_1_yes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
