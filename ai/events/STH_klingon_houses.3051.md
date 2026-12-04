# STH_klingon_houses.3051

- **Type:** Event
- **ID:** `STH_klingon_houses.3051`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3051](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3051)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Has Active Tradition: Soldiers of the Empire
- **Not:** Country flag *"great_house_war_honours_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"great_house_war_honours_cooldown"* (30 days)
- Remember this as target *"klingon_empire"*
- **Every Subject:**
  - **Where:**
    - Country type is **Great House**
  - **Remove Opinion Modifier:**
    - Who: Event Target:Klingon Empire
    - Modifier: Soldiers of the Empire
  - Remove country flag *"great_house_spoils_claimant"*
- **Every Subject:**
  - **Where:**
    - Country type is **Great House**
    - Set variable *"houseWarContribution"* = \[object Object\]
  - Set country flag *"great_house_spoils_claimant"* (180 days)
  - Apply opinion modifier *"opinion_large_house_honour"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
    - +15 Add Loyalty
  - Clear Variable: HouseWarContribution
- **Every Subject:**
  - **Where:**
    - Country type is **Great House**
    - Set variable *"houseWarContribution"* = \[object Object\]
    - Set variable *"houseWarContribution"* = \[object Object\]
  - Apply opinion modifier *"opinion_med_house_honour"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
    - +7 Add Loyalty
  - Clear Variable: HouseWarContribution
- **Every Subject:**
  - **Where:**
    - Country type is **Great House**
    - Set variable *"houseWarContribution"* = \[object Object\]
  - Apply opinion modifier *"opinion_small_house_dishonour"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
    - -10 Add Loyalty
  - Clear Variable: HouseWarContribution
- **Every Subject:**
  - **Where:**
    - Country type is **Great House**
    - Set variable *"houseWarContribution"* = \[object Object\]
  - Clear Variable: HouseWarContribution
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - Trigger event [STH_klingon_houses.3053](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3053.md) after 3 days
- **If the following is true:**
  - Is player-controlled
  - **For any subject where:**
    - Country type is **Great House**
    - Country flag *"great_house_spoils_claimant"* is set
- **Then do:**
  - **Random Subject:**
    - **Where:**
      - Country type is **Great House**
      - Country flag *"great_house_spoils_claimant"* is set
    - Remember this as target *"great_house_spoils_claimant"*
  - Trigger event [STH_klingon_houses.3054](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3054.md) after 10 days

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
every_subject = {
    limit = {
        is_country_type = great_house
        check_variable = {
            which = houseWarContribution
            value >= 8
        }
    }
    set_timed_country_flag = {
        flag = great_house_spoils_claimant
        days = 180
    }
    add_opinion_modifier = {
        who = event_target:klingon_empire
        modifier = opinion_large_house_honour
    }
    random_agreement = {
        limit = {
            owner = {
                is_same_value = event_target:klingon_empire
            }
        }
        add_loyalty = 15
    }
    clear_variable = houseWarContribution
}
every_subject = {
    limit = {
        is_country_type = great_house
        check_variable = {
            which = houseWarContribution
            value >= 3
        }
        check_variable = {
            which = houseWarContribution
            value < 8
        }
    }
    add_opinion_modifier = {
        who = event_target:klingon_empire
        modifier = opinion_med_house_honour
    }
    random_agreement = {
        limit = {
            owner = {
                is_same_value = event_target:klingon_empire
            }
        }
        add_loyalty = 7
    }
    clear_variable = houseWarContribution
}
every_subject = {
    limit = {
        is_country_type = great_house
        check_variable = {
            which = houseWarContribution
            value <= 0
        }
    }
    add_opinion_modifier = {
        who = event_target:klingon_empire
        modifier = opinion_small_house_dishonour
    }
    random_agreement = {
        limit = {
            owner = {
                is_same_value = event_target:klingon_empire
            }
        }
        add_loyalty = -10
    }
    clear_variable = houseWarContribution
}
every_subject = {
    limit = {
        is_country_type = great_house
        check_variable = {
            which = houseWarContribution
            value > 0
        }
    }
    clear_variable = houseWarContribution
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_lost`
- `on_war_won`

## Triggered By (5)

Events that fire this event:

- [`STH_klingon_houses.3055`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3055.md) - via its own effects (not a specific option)
- [`STH_klingon_houses.3056`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3056.md) - via its own effects (not a specific option)
- [`STH_war.9951`](https://www.stnewhorizons.org/ai/events/STH_war.9951.md) - via its own effects (not a specific option)
- [`STH_war.9961`](https://www.stnewhorizons.org/ai/events/STH_war.9961.md) - via its own effects (not a specific option)
- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Honours of the War](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3053.md) (`STH_klingon_houses.3053`) - from the event's own effects (not a specific option)
- [A House Claims War Spoils](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3054.md) (`STH_klingon_houses.3054`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md) <- **this event**

## Flags set by this event

`great_house_spoils_claimant`, `great_house_war_honours_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
