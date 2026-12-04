# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.114`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.114](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_the_hundred_2` ([image](https://www.stnewhorizons.org/pictures/theHundred2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The lead xenoanthropologist assigned to the changeling - a term coined by the spouse of the project lead - has successfully taught the being to communicate verbally. Having formed itself into crude representation of a \[Root.GetSpeciesName\], it has begun to question its position in \[Root.GetSpeciesAdj\] society.

**Condition** (this text is used if):

- **The owner:**
  - **None of the following:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
  - **Not:** Country flag *"found_changeling"* is set

## Description variant 2 of 2

The lead xenoanthropologist assigned to the changeling has successfully taught the being to communicate verbally. Having formed itself into crude representation of a \[Root.GetSpeciesName\], it has begun to question its position in \[Root.GetSpeciesAdj\] society.

**Condition** (this text is used if):

- **The owner:**
  - **Any one of:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
    - Country flag *"found_changeling"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"found_changeling"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_dominion_story.114.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - **Modifier:**
        - `factor = 1.5`
        - Set variable *"changeling_research"* = \[object Object\]
      - **Modifier:**
        - `factor = 1.75`
        - Set variable *"changeling_research"* = \[object Object\]
      - **Modifier:**
        - `factor = 2`
        - Set variable *"changeling_research"* = \[object Object\]
      - Trigger event [STH_dominion_story.150](https://www.stnewhorizons.org/ai/events/STH_dominion_story.150.md) after 7 days (random delay up to 2 days)
    - **20:**
      - **Modifier:**
        - `factor = 0.75`
        - Set variable *"changeling_research"* = \[object Object\]
      - Trigger event [STH_dominion_story.151](https://www.stnewhorizons.org/ai/events/STH_dominion_story.151.md) after 7 days (random delay up to 2 days)
    - **20:**
      - **If the following is true:**
        - **None of the following:**
          - **For any country where:**
            - Is Changeling Empire: **yes**
            - Has communications with The root scope -> The owner
      - **Then do:**
        - Trigger event [STH_dominion_story.152](https://www.stnewhorizons.org/ai/events/STH_dominion_story.152.md) after 7 days (random delay up to 2 days)
      - **Otherwise:**
        - Trigger event [STH_dominion_story.153](https://www.stnewhorizons.org/ai/events/STH_dominion_story.153.md) after 7 days (random delay up to 2 days)

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    random_list = {
        60 = {
            modifier = {
                factor = 1.5
                check_variable = {
                    which = changeling_research
                    value > 15
                }
            }
            modifier = {
                factor = 1.75
                check_variable = {
                    which = changeling_research
                    value > 30
                }
            }
            modifier = {
                factor = 2
                check_variable = {
                    which = changeling_research
                    value > 50
                }
            }
            country_event = {
                id = STH_dominion_story.150
                days = 7
                random = 2
            }
        }
        20 = {
            modifier = {
                factor = 0.75
                check_variable = {
                    which = changeling_research
                    value > 15
                }
            }
            country_event = {
                id = STH_dominion_story.151
                days = 7
                random = 2
            }
        }
        20 = {
            if = {
                limit = {
                    NOT = {
                        any_country = {
                            is_changeling_empire = yes
                            has_communications = root.owner
                        }
                    }
                }
                country_event = {
                    id = STH_dominion_story.152
                    days = 7
                    random = 2
                }
            }
            else = {
                country_event = {
                    id = STH_dominion_story.153
                    days = 7
                    random = 2
                }
            }
        }
    }
}
```

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.150.md) (`STH_dominion_story.150`)
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.151.md) (`STH_dominion_story.151`)
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.152.md) (`STH_dominion_story.152`)
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.153.md) (`STH_dominion_story.153`)

## Triggers (4)

Events this event fires:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.150.md) (`STH_dominion_story.150`) - from option 1
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.151.md) (`STH_dominion_story.151`) - from option 1
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.152.md) (`STH_dominion_story.152`) - from option 1
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.153.md) (`STH_dominion_story.153`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.114.md) (`STH_dominion_story.114`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.114.md) (`STH_dominion_story.114`) <- **this event**
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.150.md) (`STH_dominion_story.150`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.151.md) (`STH_dominion_story.151`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.152.md) (`STH_dominion_story.152`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.153.md) (`STH_dominion_story.153`)
- depth 2: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_dominion_story.160.md) (`STH_dominion_story.160`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.154.md) (`STH_dominion_story.154`)

## Flags set by this event

`found_changeling`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
