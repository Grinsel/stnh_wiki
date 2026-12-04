# STH_bajoran_mechanics.110

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.110`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.110](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **20:**
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Modifier:**
      - `factor = 1.05`
      - Set variable *"bajoranPiety"* = \[object Object\]
    - Trigger event [STH_bajoran_mechanics.111](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.111.md)
    - **If the following is true:**
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Then do:**
      - Set variable *"bajoranPiety"* = -20
    - **Otherwise, if:**
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Then do:**
      - Set variable *"bajoranPiety"* = -10
  - **10:**
    - **Modifier:**
      - `factor = 1.5`
      - **The source's source:**
        - Leader flag *"bajoranKai"* is set
    - Trigger event [STH_bajoran_mechanics.112](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.112.md)
    - **If the following is true:**
      - Set variable *"bajoranPiety"* = \[object Object\]
    - **Then do:**
      - Set variable *"bajoranPiety"* = -5

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
random_list = {
    20 = {
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 0
            }
        }
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 10
            }
        }
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 20
            }
        }
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 30
            }
        }
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 40
            }
        }
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 50
            }
        }
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 60
            }
        }
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 70
            }
        }
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 80
            }
        }
        modifier = {
            factor = 1.05
            check_variable = {
                which = bajoranPiety
                value > 90
            }
        }
        country_event = {
            id = STH_bajoran_mechanics.111
            scopes = {
                from = from
                fromfrom = fromfrom
            }
        }
        if = {
            limit = {
                check_variable = {
                    which = bajoranPiety
                    value > 19
                }
            }
            change_variable = {
                which = bajoranPiety
                value = -20
            }
        }
        else_if = {
            limit = {
                check_variable = {
                    which = bajoranPiety
                    value > 9
                }
            }
            change_variable = {
                which = bajoranPiety
                value = -10
            }
        }
    }
    10 = {
        modifier = {
            factor = 1.5
            fromfrom = {
                has_leader_flag = bajoranKai
            }
        }
        country_event = {
            id = STH_bajoran_mechanics.112
            scopes = {
                from = from
                fromfrom = fromfrom
            }
        }
        if = {
            limit = {
                check_variable = {
                    which = bajoranPiety
                    value > 4
                }
            }
            change_variable = {
                which = bajoranPiety
                value = -5
            }
        }
    }
}
```

## Triggered By (1)

Events that fire this event:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`) - via option 2 "Kai \[bajoranKai.GetName\].", option 3 "Vedek \[bajoranVedek1.GetName\].", option 4 "Vedek \[bajoranVedek2.GetName\].", option 5 "Vedek \[bajoranVedek3.GetName\]."

## Triggers (2)

Events this event fires:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.111.md) (`STH_bajoran_mechanics.111`) - from the event's own effects (not a specific option)
- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.112.md) (`STH_bajoran_mechanics.112`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`)
- depth 1: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md) (`STH_bajoran_mechanics.103`)
- depth 3: [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md) <- **this event**
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.111.md) (`STH_bajoran_mechanics.111`)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.112.md) (`STH_bajoran_mechanics.112`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
