# STH_synthetics.50

- **Type:** Event
- **ID:** `STH_synthetics.50`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.50](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_synthetic_revolution_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **33:**
    - **Modifier:**
      - `factor = 1`
      - Country flag *"la_sirena_outcome_worst"* is set OR Country flag *"la_sirena_outcome_bad"* is set
    - **Modifier:**
      - `factor = 1.2`
      - **None of these:**
        - Country flag *"both_daughters_of_data"* is set
        - Country flag *"one_daughters_of_data"* is set
    - **Modifier:**
      - `factor = 1.1`
      - Country flag *"la_sirena_crew_backup"* is set
    - **Modifier:**
      - `factor = 1`
      - Set variable *"la_sirena_crew"* = \[object Object\]
    - **Modifier:**
      - `factor = 1`
      - Global flag *"sutra_takeover"* is set
    - Trigger event [STH_synthetics.51](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) after 3 days
  - **33:**
    - **Modifier:**
      - `factor = 1`
      - Country flag *"la_sirena_outcome_good"* is set OR Country flag *"la_sirena_outcome_best"* is set
    - **Modifier:**
      - `factor = 1.2`
      - Country flag *"one_daughters_of_data"* is set
    - **Modifier:**
      - `factor = 1.1`
      - Country flag *"la_sirena_crew_no_backup"* is set
    - **Modifier:**
      - `factor = 1`
      - Set variable *"la_sirena_crew"* = \[object Object\]
      - Set variable *"la_sirena_crew"* = \[object Object\]
    - **Modifier:**
      - `factor = 1`
      - **Not:** Global flag *"sutra_takeover"* is set
    - Trigger event [STH_synthetics.52](https://www.stnewhorizons.org/ai/events/STH_synthetics.52.md) after 3 days
  - **33:**
    - **Modifier:**
      - `factor = 1`
      - **None of these:**
        - Country flag *"la_sirena_outcome_good"* is set
        - Country flag *"la_sirena_outcome_best"* is set
        - Country flag *"la_sirena_outcome_worst"* is set
        - Country flag *"la_sirena_outcome_bad"* is set
    - **Modifier:**
      - `factor = 1.2`
      - Country flag *"both_daughters_of_data"* is set
    - **Modifier:**
      - `factor = 1`
      - Country flag *"la_sirena_crew_no_backup"* is set
    - **Modifier:**
      - `factor = 1`
      - Set variable *"la_sirena_crew"* = \[object Object\]
    - **Modifier:**
      - `factor = 1`
      - **Not:** Global flag *"sutra_takeover"* is set
    - Trigger event [STH_synthetics.53](https://www.stnewhorizons.org/ai/events/STH_synthetics.53.md) after 3 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
random_list = {
    33 = {
        modifier = {
            factor = 1
            OR = {
                has_country_flag = la_sirena_outcome_worst
                has_country_flag = la_sirena_outcome_bad
            }
        }
        modifier = {
            factor = 1.2
            NOR = {
                has_country_flag = both_daughters_of_data
                has_country_flag = one_daughters_of_data
            }
        }
        modifier = {
            factor = 1.1
            has_country_flag = la_sirena_crew_backup
        }
        modifier = {
            factor = 1
            check_variable = {
                which = la_sirena_crew
                value < 2
            }
        }
        modifier = {
            factor = 1
            has_global_flag = sutra_takeover
        }
        country_event = {
            id = STH_synthetics.51
            days = 3
        }
    }
    33 = {
        modifier = {
            factor = 1
            OR = {
                has_country_flag = la_sirena_outcome_good
                has_country_flag = la_sirena_outcome_best
            }
        }
        modifier = {
            factor = 1.2
            has_country_flag = one_daughters_of_data
        }
        modifier = {
            factor = 1.1
            has_country_flag = la_sirena_crew_no_backup
        }
        modifier = {
            factor = 1
            check_variable = {
                which = la_sirena_crew
                value > 2
            }
            check_variable = {
                which = la_sirena_crew
                value < 4
            }
        }
        modifier = {
            factor = 1
            NOT = {
                has_global_flag = sutra_takeover
            }
        }
        country_event = {
            id = STH_synthetics.52
            days = 3
        }
    }
    33 = {
        modifier = {
            factor = 1
            NOR = {
                has_country_flag = la_sirena_outcome_good
                has_country_flag = la_sirena_outcome_best
                has_country_flag = la_sirena_outcome_worst
                has_country_flag = la_sirena_outcome_bad
            }
        }
        modifier = {
            factor = 1.2
            has_country_flag = both_daughters_of_data
        }
        modifier = {
            factor = 1
            has_country_flag = la_sirena_crew_no_backup
        }
        modifier = {
            factor = 1
            check_variable = {
                which = la_sirena_crew
                value >= 4
            }
        }
        modifier = {
            factor = 1
            NOT = {
                has_global_flag = sutra_takeover
            }
        }
        country_event = {
            id = STH_synthetics.53
            days = 3
        }
    }
}
```

## Triggered By (1)

Events that fire this event:

- [`STH_synthetics.48`](https://www.stnewhorizons.org/ai/events/STH_synthetics.48.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) (`STH_synthetics.51`) - from the event's own effects (not a specific option)
- [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.52.md) (`STH_synthetics.52`) - from the event's own effects (not a specific option)
- [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.53.md) (`STH_synthetics.53`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) (`STH_synthetics.51`)
- depth 8: [`STH_synthetics.50`](https://www.stnewhorizons.org/ai/events/STH_synthetics.50.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
