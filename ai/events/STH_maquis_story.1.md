# STH_maquis_story.1

- **Type:** Event
- **ID:** `STH_maquis_story.1`
- **Listed in:** [Events > STH_maquis_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_story&selectedEvent=STH_maquis_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_story&selectedEvent=STH_maquis_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_story` (faction: generic, category: story, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_maquis_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- Country type is **Neutral Zone**
- Country flag *"nzUnstable"* is set
- **For any country where:**
  - **The root scope:**
    - Country flag *"neutralZoneFor:@Prev"* is set
    - **For any system within borders where:**
      - Star flag *"neutralFrom:@PrevPrev"* is set
      - **Any System Planet:**
        - Is a colony
  - Has **Fanatic Authoritarian** ethic OR Has **Authoritarian** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic
  - **Not:** Country flag *"united_federation_of_planets"* is set
- **For any country where:**
  - **The root scope:**
    - Country flag *"neutralZoneFor:@Prev"* is set
    - **For any system within borders where:**
      - Star flag *"neutralFrom:@PrevPrev"* is set
      - **Any System Planet:**
        - Is a colony
  - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - **The root scope:**
      - Country flag *"neutralZoneFor:@Prev"* is set
    - Country flag *"united_federation_of_planets"* is set
  - Remember this as target *"countryA"*
  - *Log: "got Country A"*
- **Pick a random country:**
  - **Where:**
    - **The root scope:**
      - Country flag *"neutralZoneFor:@Prev"* is set
    - **Not:** Is the same as Target "countryA"
  - Remember this as target *"countryB"*
  - *Log: "got Country B"*
- **Random System Within Border:**
  - **Where:**
    - Star flag *"neutralFrom:@event_target:countryA"* is set
    - **Any System Planet:**
      - Is a colony
  - **Random System Planet:**
    - **Where:**
      - Is a colony
    - Remember this as target *"countryAPlanet"*
    - *Log: "got Planet A"*
- **Random System Within Border:**
  - **Where:**
    - Star flag *"neutralFrom:@event_target:countryB"* is set
    - **Any System Planet:**
      - Is a colony
  - **Random System Planet:**
    - **Where:**
      - Is a colony
    - Remember this as target *"countryBPlanet"*
    - *Log: "got Planet B"*
- **If the following is true:**
  - Set variable *"nzTension"* = \[object Object\]
- **Then do:**
  - *Log: "tension greater than 60"*
  - **Randomly choose one of:**
    - **10:**
      - *Log: "Maquis 4"*
      - Trigger event [STH_maquis_story.4](https://www.stnewhorizons.org/ai/events/STH_maquis_story.4.md) after 20 days (random delay up to 7 days)
    - **10:**
      - *Log: "Maquis 2"*
      - **Target "countryB":**
        - Trigger event [STH_maquis_story.2](https://www.stnewhorizons.org/ai/events/STH_maquis_story.2.md) after 20 days (random delay up to 7 days)
      - *Log: "Maquis 3"*
      - **Target "countryA":**
        - Trigger event [STH_maquis_story.3](https://www.stnewhorizons.org/ai/events/STH_maquis_story.3.md) after 20 days (random delay up to 7 days)
- **Otherwise:**
  - *Log: "Maquis 2"*
  - **Target "countryB":**
    - Trigger event [STH_maquis_story.2](https://www.stnewhorizons.org/ai/events/STH_maquis_story.2.md) after 20 days (random delay up to 7 days)
  - *Log: "Maquis 3"*
  - **Target "countryA":**
    - Trigger event [STH_maquis_story.3](https://www.stnewhorizons.org/ai/events/STH_maquis_story.3.md) after 20 days (random delay up to 7 days)

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        check_variable = {
            which = nzTension
            value > 60
        }
    }
    log = "tension greater than 60"
    random_list = {
        10 = {
            log = "Maquis 4"
            country_event = {
                id = STH_maquis_story.4
                days = 20
                random = 7
                scopes = {
                    from = event_target:countryA
                    fromfrom = event_target:countryB
                    fromfromfrom = event_target:countryAPlanet
                    fromfromfromfrom = event_target:countryBPlanet
                }
            }
        }
        10 = {
            log = "Maquis 2"
            event_target:countryB = {
                country_event = {
                    id = STH_maquis_story.2
                    days = 20
                    random = 7
                    scopes = {
                        from = event_target:countryA
                        fromfrom = event_target:countryAPlanet
                        fromfromfrom = event_target:countryBPlanet
                        fromfromfromfrom = root
                    }
                }
            }
            log = "Maquis 3"
            event_target:countryA = {
                country_event = {
                    id = STH_maquis_story.3
                    days = 20
                    random = 7
                    scopes = {
                        from = event_target:countryB
                        fromfrom = event_target:countryAPlanet
                        fromfromfrom = event_target:countryBPlanet
                        fromfromfromfrom = root
                    }
                }
            }
        }
    }
}
```

## Triggers (3)

Events this event fires:

- [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.2.md) (`STH_maquis_story.2`) - from the event's own effects (not a specific option)
- [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.3.md) (`STH_maquis_story.3`) - from the event's own effects (not a specific option)
- [`STH_maquis_story.4`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.4.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_maquis_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_maquis_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.1.md) <- **this event**
- depth 1: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.2.md) (`STH_maquis_story.2`)
- depth 1: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.3.md) (`STH_maquis_story.3`)
- depth 1: [`STH_maquis_story.4`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.4.md)
- depth 2: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.10.md) (`STH_maquis_story.10`)
- depth 2: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.11.md) (`STH_maquis_story.11`)
- depth 2: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.12.md) (`STH_maquis_story.12`)
- depth 2: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.20.md) (`STH_maquis_story.20`)
- depth 2: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.21.md) (`STH_maquis_story.21`)
- depth 2: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.22.md) (`STH_maquis_story.22`)
- depth 2: [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.30.md) (`STH_maquis_story.30`)
- depth 2: [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.31.md) (`STH_maquis_story.31`)
- depth 3: [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.34.md) (`STH_maquis_story.34`)
- depth 3: [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.32.md) (`STH_maquis_story.32`)
- depth 3: [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.33.md) (`STH_maquis_story.33`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
