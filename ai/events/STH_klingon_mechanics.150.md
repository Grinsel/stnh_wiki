# STH_klingon_mechanics.150

- **Type:** Event
- **ID:** `STH_klingon_mechanics.150`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.150](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Has valid civic: **Great Houses**
  - **Random Subject:**
    - **Where:**
      - Is Great House Country: **yes**
    - Trigger event [STH_klingon_mechanics.153](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.153.md) after 180 days (random delay up to 170 days)
    - Trigger event [STH_klingon_mechanics.154](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.154.md) after 30 days
    - **If the following is true:**
      - Set variable *"houseDisloyalty"* = \[object Object\]
    - **Then do:**
      - Set variable *"houseDisloyalty"* = -300
  - **Random Subject:**
    - **Where:**
      - Is Great House Country: **yes**
    - Remember this as target *"great_house_faction_1"*
    - **Get Kdf Gh Country:**
      - **Target:** great_house_country_1
  - **Random Subject:**
    - **Where:**
      - Is Great House Country: **yes**
      - **Not:** Is the same as Target "great house faction 1"
    - Remember this as target *"great_house_faction_2"*
    - **Get Kdf Gh Country:**
      - **Target:** great_house_country_2
- **Pick a random country:**
  - **Where:**
    - Has valid civic: **Great Houses**
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
    - Remember this as target *"factionTemp"*
    - **Target "factionTemp":**
      - Get Faction Country Temp: **yes**
    - **If the following is true:**
      - Target "factionCountryTemp" exists
    - **Then do:**
      - **If the following is true:**
        - **Target "factionTemp":**
          - Is Loyal To: Event Target:Klingon Empire
      - **Then do:**
        - **Target "factionCountryTemp":**
          - **If the following is true:**
            - **Has Opinion Modifier:**
              - Who: Event Target:Klingon Empire
              - Modifier: House Dishonour
          - **Then do:**
            - **Remove Opinion Modifier:**
              - Who: Event Target:Klingon Empire
              - Modifier: House Dishonour
          - Apply opinion modifier *"opinion_house_loyalty"* towards Target "klingon empire"
      - **If the following is true:**
        - **Target "factionTemp":**
          - Is Disloyal To: Event Target:Klingon Empire
      - **Then do:**
        - **Target "factionCountryTemp":**
          - **If the following is true:**
            - **Has Opinion Modifier:**
              - Who: Event Target:Klingon Empire
              - Modifier: House Loyalty
          - **Then do:**
            - **Remove Opinion Modifier:**
              - Who: Event Target:Klingon Empire
              - Modifier: House Loyalty
          - Apply opinion modifier *"opinion_house_disloyalty"* towards Target "klingon empire"
      - **If the following is true:**
        - **Target "factionTemp":**
          - Country flag *"klingon_ruling_house"* is set
      - **Then do:**
        - **Target "factionCountryTemp":**
          - Apply opinion modifier *"opinion_we_serve_the_empire"* towards Target "klingon empire"
    - **Otherwise:**

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
random_country = {
    limit = {
        has_valid_civic = civic_great_houses
    }
    random_subject = {
        limit = {
            is_great_house_country = yes
        }
        country_event = {
            id = STH_klingon_mechanics.153
            days = 180
            random = 170
        }
        country_event = {
            id = STH_klingon_mechanics.154
            days = 30
        }
        if = {
            limit = {
                check_variable = {
                    which = houseDisloyalty
                    value <= -301
                }
            }
            set_variable = {
                which = houseDisloyalty
                value = -300
            }
        }
    }
    random_subject = {
        limit = {
            is_great_house_country = yes
        }
        save_event_target_as = great_house_faction_1
        get_kdf_gh_country = {
            target = great_house_country_1
        }
    }
    random_subject = {
        limit = {
            is_great_house_country = yes
            NOT = {
                is_same_value = event_target:great_house_faction_1
            }
        }
        save_event_target_as = great_house_faction_2
        get_kdf_gh_country = {
            target = great_house_country_2
        }
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [`STH_klingon_mechanics.153`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.153.md) - from the event's own effects (not a specific option)
- [`STH_klingon_mechanics.154`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.154.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics.150`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.150.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.150`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.150.md) <- **this event**
- depth 1: [`STH_klingon_mechanics.153`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.153.md)
- depth 1: [`STH_klingon_mechanics.154`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.154.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
