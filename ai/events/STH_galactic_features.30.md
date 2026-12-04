# STH_galactic_features.30

- **Type:** Event
- **ID:** `STH_galactic_features.30`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.30](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.30)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Country flag *"doomsday_country"* is set
  - **Not:** Global flag *"destroyed_doomsday"* is set
- **For any owned ship where:**
  - Ship size is **Doomsday Machine**
- The source exists
- **The source:**
  - Is Scope Type: Planet
  - **None of these:**
    - Planet class is **Class D (Asteroid)**
    - Planet class is **Class D (Geomorteus)**
    - Planet class is **Broken Planet**
    - Is Star: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "DOOMSDAY DEBUG: doomsday fleet entered valid planet orbit"*
- **The source:**
  - **Randomly choose one of:**
    - **10:**
      - Set variable *"doomsday_consumption"* = 15
    - **10:**
      - Set variable *"doomsday_consumption"* = 25
    - **10:**
      - Set variable *"doomsday_consumption"* = 35
  - Remember this globally as target *"doomsdayMachinePlanet"*
  - Remember this as target *"doomsdayMachineConsumingPlanet"*
- **If the following is true:**
  - **The source:**
    - Set variable *"doomsday_consumption"* = \[object Object\]
    - Set variable *"doomsday_consumption"* = \[object Object\]
    - **Not:** Planet class is **Broken Planet**
    - **Not:** Planet class is **Class D (Geomorteus)**
- **Then do:**
  - **The source:**
    - Destroy Colony: **yes**
    - Change Pc: Class D (Geomorteus)
  - **For every country:**
    - **Where:**
      - **For any owned planet where:**
        - **Distance:**
          - Source: Event Target:DoomsdayMachinePlanet
          - Max Distance: at most 100
    - Trigger event [STH_galactic_features.4](https://www.stnewhorizons.org/ai/events/STH_galactic_features.4.md)
- **If the following is true:**
  - **The source:**
    - Set variable *"doomsday_consumption"* = \[object Object\]
    - Set variable *"doomsday_consumption"* = \[object Object\]
    - **Not:** Planet class is **Broken Planet**
- **Then do:**
  - **The source:**
    - Destroy Colony: **yes**
    - Change Pc: Broken Planet
  - **For every country:**
    - **Where:**
      - **For any owned planet where:**
        - **Distance:**
          - Source: Event Target:DoomsdayMachinePlanet
          - Max Distance: at most 100
    - Trigger event [STH_galactic_features.5](https://www.stnewhorizons.org/ai/events/STH_galactic_features.5.md)
- **If the following is true:**
  - **The source:**
    - Set variable *"doomsday_consumption"* = \[object Object\]
    - **Not:** Planet class is **Broken Planet**
- **Then do:**
  - **The source:**
    - Destroy Colony: **yes**
    - Change Pc: Broken Planet
  - **For every country:**
    - **Where:**
      - **For any owned planet where:**
        - **Distance:**
          - Source: Event Target:DoomsdayMachinePlanet
          - Max Distance: at most 100
    - Trigger event [STH_galactic_features.6](https://www.stnewhorizons.org/ai/events/STH_galactic_features.6.md)
- **The owner:**
  - Trigger event [STH_galactic_features.3](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md) after 30 days (random delay up to 10 days)

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
if = {
    limit = {
        from = {
            check_variable = {
                which = doomsday_consumption
                value > 0
            }
            check_variable = {
                which = doomsday_consumption
                value < 50
            }
            NOT = {
                is_planet_class = pc_broken
            }
            NOT = {
                is_planet_class = pc_barren
            }
        }
    }
    from = {
        destroy_colony = yes
        change_pc = pc_barren
    }
    every_country = {
        limit = {
            any_owned_planet = {
                distance = {
                    source = event_target:doomsdayMachinePlanet
                    max_distance <= 100
                }
            }
        }
        country_event = {
            id = STH_galactic_features.4
        }
    }
}
if = {
    limit = {
        from = {
            check_variable = {
                which = doomsday_consumption
                value > 49
            }
            check_variable = {
                which = doomsday_consumption
                value < 100
            }
            NOT = {
                is_planet_class = pc_broken
            }
        }
    }
    from = {
        destroy_colony = yes
        change_pc = pc_broken
    }
    every_country = {
        limit = {
            any_owned_planet = {
                distance = {
                    source = event_target:doomsdayMachinePlanet
                    max_distance <= 100
                }
            }
        }
        country_event = {
            id = STH_galactic_features.5
        }
    }
}
if = {
    limit = {
        from = {
            check_variable = {
                which = doomsday_consumption
                value >= 100
            }
            NOT = {
                is_planet_class = pc_broken
            }
        }
    }
    from = {
        destroy_colony = yes
        change_pc = pc_broken
    }
    every_country = {
        limit = {
            any_owned_planet = {
                distance = {
                    source = event_target:doomsdayMachinePlanet
                    max_distance <= 100
                }
            }
        }
        country_event = {
            id = STH_galactic_features.6
        }
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_enter_orbit`

## Triggers (4)

Events this event fires:

- [`STH_galactic_features.3`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md) - from the event's own effects (not a specific option)
- [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.4.md) (`STH_galactic_features.4`) - from the event's own effects (not a specific option)
- [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.5.md) (`STH_galactic_features.5`) - from the event's own effects (not a specific option)
- [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.6.md) (`STH_galactic_features.6`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1.md) (`STH_galactic_features.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1.md) (`STH_galactic_features.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2.md) (`STH_galactic_features.2`)
- depth 1: [`STH_galactic_features.3`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.4.md) (`STH_galactic_features.4`)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.5.md) (`STH_galactic_features.5`)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.6.md) (`STH_galactic_features.6`)
- depth 2: [`STH_galactic_features.30`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.30.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
