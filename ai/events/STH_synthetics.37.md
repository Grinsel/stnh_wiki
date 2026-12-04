# Et in Arcadia Ego

- **Type:** Event
- **ID:** `STH_synthetics.37`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.37](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Et in Arcadia Ego (text key `STH_synthetics.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:coppelius_planet`
- **Picture:** `sth_GFX_evt_coppeliusPlanet3` ([image](https://www.stnewhorizons.org/pictures/coppeliusPlanet3.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

AI Soong, his second in command an Android called Sutra and the rest of the council leave to discuss matters and weigh up their next steps, whilst the crew of La Sirena wait for a response, knowing that the impending armada with its intentions to destroy the colony looms ever closer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **25:**
    - **Modifier:**
      - `factor = 2`
      - Country flag *"la_sirena_crew_ashaDahj_dead"* is set AND Country flag *"la_sirena_crew_ashaSoji_dead"* is set
    - Trigger event [STH_synthetics.38](https://www.stnewhorizons.org/ai/events/STH_synthetics.38.md) after 1 days
    - Set country flag *"la_sirena_outcome_worst"*
  - **25:**
    - **Modifier:**
      - `factor = 3`
      - Set variable *"la_sirena_crew"* = \[object Object\]
    - Trigger event [STH_synthetics.38](https://www.stnewhorizons.org/ai/events/STH_synthetics.38.md) after 1 days
    - Set country flag *"la_sirena_outcome_worst"*
  - **25:**
    - **Modifier:**
      - `factor = 10`
      - Set variable *"la_sirena_crew"* = 2
    - Trigger event [STH_synthetics.38](https://www.stnewhorizons.org/ai/events/STH_synthetics.38.md) after 1 days
    - Set country flag *"la_sirena_outcome_bad"*
  - **25:**
    - **Modifier:**
      - `factor = 10`
      - Set variable *"la_sirena_crew"* = 3
    - Set country flag *"la_sirena_outcome_good"*
    - Trigger event [STH_synthetics.40](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) after 5 days
  - **25:**
    - **Modifier:**
      - `factor = 15`
      - Set variable *"la_sirena_crew"* = 4
    - Set country flag *"la_sirena_outcome_best"*
    - Trigger event [STH_synthetics.40](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) after 5 days
  - **25:**
    - **Modifier:**
      - `factor = 10`
      - Set variable *"la_sirena_crew"* = \[object Object\]
    - Set country flag *"la_sirena_outcome_best"*
    - Trigger event [STH_synthetics.40](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) after 5 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
random_list = {
    25 = {
        modifier = {
            factor = 2
            AND = {
                has_country_flag = la_sirena_crew_ashaDahj_dead
                has_country_flag = la_sirena_crew_ashaSoji_dead
            }
        }
        country_event = {
            id = STH_synthetics.38
            days = 1
        }
        set_country_flag = la_sirena_outcome_worst
    }
    25 = {
        modifier = {
            factor = 3
            check_variable = {
                which = la_sirena_crew
                value <= 1
            }
        }
        country_event = {
            id = STH_synthetics.38
            days = 1
        }
        set_country_flag = la_sirena_outcome_worst
    }
    25 = {
        modifier = {
            factor = 10
            check_variable = {
                which = la_sirena_crew
                value = 2
            }
        }
        country_event = {
            id = STH_synthetics.38
            days = 1
        }
        set_country_flag = la_sirena_outcome_bad
    }
    25 = {
        modifier = {
            factor = 10
            check_variable = {
                which = la_sirena_crew
                value = 3
            }
        }
        set_country_flag = la_sirena_outcome_good
        country_event = {
            id = STH_synthetics.40
            days = 5
        }
    }
    25 = {
        modifier = {
            factor = 15
            check_variable = {
                which = la_sirena_crew
                value = 4
            }
        }
        set_country_flag = la_sirena_outcome_best
        country_event = {
            id = STH_synthetics.40
            days = 5
        }
    }
    25 = {
        modifier = {
            factor = 10
            check_variable = {
                which = la_sirena_crew
                value >= 5
            }
        }
        set_country_flag = la_sirena_outcome_best
        country_event = {
            id = STH_synthetics.40
            days = 5
        }
    }
}
```

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`) - via option 5 "We will help you.", option 6 "You are on your own."

## Triggers (2)

Events this event fires:

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.38.md) (`STH_synthetics.38`) - from the event's own effects (not a specific option)
- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)
- depth 8: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)
- depth 9: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`)
- depth 10: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`)
- depth 11: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`) <- **this event**

## Flags set by this event

`la_sirena_outcome_bad`, `la_sirena_outcome_best`, `la_sirena_outcome_good`, `la_sirena_outcome_worst`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
