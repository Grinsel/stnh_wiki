# STH_federation_story.2209

- **Type:** Event
- **ID:** `STH_federation_story.2209`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2209](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2209)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Fleet flag *"whale_probe_fleet"* is set
- The orbited body exists
- **The orbited body:**
  - **The planet:**
    - Has Carrier Flag: Sol Earth OR Planet flag *"sol_earth"* is set
  - The owner exists
  - **The owner:**
    - Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - **Random System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Set Carrier Flag: WhaleProbeTimeTravelStar
    - Set planet flag *"whaleProbeTimeTravelStar"*
    - Remember this as target *"timeTravelStar"*
- **The orbited body:**
  - **If the following is true:**
    - Set variable *"whale_probe_search"* = \[object Object\]
  - **Then do:**
    - **Carrier Event:**
      - Id: STH Federation Story.2212
  - **Otherwise:**
    - **Randomly choose one of:**
      - **10:**
        - **Carrier Event:**
          - Id: STH Federation Story.2210
      - **10:**
        - **Carrier Event:**
          - Id: STH Federation Story.2211
  - **The owner:**
    - **If the following is true:**
      - **Not:** Has Special Project: Search For Whales
      - **Not:** Country flag *"whale_probe_crisis_resolved_peacefully"* is set
      - **Not:** Country flag *"whale_probe_crisis_resolved_forcefully"* is set
    - **Then do:**
      - **Enable special project:**
        - Name: Search For Whales
        - Location: Event Target:TimeTravelStar
        - Owner: This
      - **Enable special project:**
        - Name: Search For Whales
        - Location: Event Target:TimeTravelStar
        - Owner: This
      - Trigger event [STH_federation_story.2213](https://www.stnewhorizons.org/ai/events/STH_federation_story.2213.md) after 1 days
- Trigger event [STH_federation_story.2209](https://www.stnewhorizons.org/ai/events/STH_federation_story.2209.md) after 45 days (random delay up to 30 days)

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
orbit = {
    if = {
        limit = {
            check_variable = {
                which = whale_probe_search
                value > 99
            }
        }
        carrier_event = {
            id = STH_federation_story.2212
        }
    }
    else = {
        random_list = {
            10 = {
                carrier_event = {
                    id = STH_federation_story.2210
                }
            }
            10 = {
                carrier_event = {
                    id = STH_federation_story.2211
                }
            }
        }
    }
    owner = {
        if = {
            limit = {
                NOT = {
                    has_special_project = WHALE_PROBE_1_PROJECT
                }
                NOT = {
                    has_country_flag = whale_probe_crisis_resolved_peacefully
                }
                NOT = {
                    has_country_flag = whale_probe_crisis_resolved_forcefully
                }
            }
            enable_special_project = {
                name = WHALE_PROBE_1_PROJECT
                location = event_target:timeTravelStar
                owner = this
            }
            enable_special_project = {
                name = WHALE_PROBE_1A_PROJECT
                location = event_target:timeTravelStar
                owner = this
            }
            country_event = {
                id = STH_federation_story.2213
                days = 1
            }
        }
    }
}
```

## Triggered By (2)

Events that fire this event:

- [`STH_federation_story.2202`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2202.md) - via its own effects (not a specific option)
- [`STH_federation_story.2209`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2209.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_federation_story.2209`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2209.md) - from the event's own effects (not a specific option)
- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2213.md) (`STH_federation_story.2213`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 3: [`STH_federation_story.2202`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2202.md)
- depth 4: [`STH_federation_story.2209`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2209.md) <- **this event**

## Flags set by this event

`whaleProbeTimeTravelStar`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
