# STH_federation_story.2001

- **Type:** Event
- **ID:** `STH_federation_story.2001`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2001](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"whale_probe_crisis_triggered"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
  - **For any owned planet where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth
  - **None of these:**
    - Country flag *"whale_probe_crisis"* is set
    - Country flag *"wrath_of_khan_era_crisis_ongoing"* is set
  - Country type is **Fail text**
  - Wrath Of Khan Era: **yes**
  - Set variable *"wrath_of_khan_era_crisis"* = \[object Object\]
  - **Any System:**
    - **Any System Planet:**
      - The owner exists
      - **The owner:**
        - Is the same as The root scope
    - **Distance:**
      - Source: Root.Capital Scope.Solar System
      - Min Distance: at least 25
      - Max Distance: at most 500
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_federation_story.2200](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) after 10 days
    - Set country flag *"whale_probe_crisis_triggered"*
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_federation_story.2001](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md) after 360 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        has_country_flag = united_federation_of_planets
        any_owned_planet = {
            planet = {
                has_carrier_flag = sol_earth
            }
        }
        NOR = {
            has_country_flag = whale_probe_crisis
            has_country_flag = wrath_of_khan_era_crisis_ongoing
        }
        is_country_type = default
        wrath_of_khan_era = yes
        check_variable = {
            which = wrath_of_khan_era_crisis
            value < 2
        }
        any_system = {
            any_system_planet = {
                exists = owner
                owner = {
                    is_same_value = root
                }
            }
            distance = {
                source = root.capital_scope.solar_system
                min_distance >= 25
                max_distance <= 500
            }
        }
    }
    random_country = {
        limit = {
            has_country_flag = united_federation_of_planets
        }
        country_event = {
            id = STH_federation_story.2200
            days = 10
        }
        set_country_flag = whale_probe_crisis_triggered
    }
}
```

## Triggered By (2)

Events that fire this event:

- [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md) - via its own effects (not a specific option)
- [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md) - from the event's own effects (not a specific option)
- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md) <- **this event**

## Flags set by this event

`whale_probe_crisis_triggered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
