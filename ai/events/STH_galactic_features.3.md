# STH_galactic_features.3

- **Type:** Event
- **ID:** `STH_galactic_features.3`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"destroyed_doomsday"* is set
- Target "doomsday country" exists
- Country flag *"doomsday_country"* is set
- **For any owned fleet where:**
  - **Not:** Is In Combat:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned fleet where:**
    - **Not:** Is In Combat:
    - Is Fleet Idle: OR The orbited body exists
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - **Not:** Is In Combat:
      - Is Fleet Idle: OR The orbited body exists
    - **If the following is true:**
      - The orbited body exists
    - **Then do:**
      - **The orbited body:**
        - **Randomly choose one of:**
          - **10:**
            - Set variable *"doomsday_consumption"* = 15
          - **10:**
            - Set variable *"doomsday_consumption"* = 25
          - **10:**
            - Set variable *"doomsday_consumption"* = 35
        - Remember this as target *"doomsdayMachineConsumingPlanet"*
      - **If the following is true:**
        - **The orbited body:**
          - Set variable *"doomsday_consumption"* = \[object Object\]
          - Set variable *"doomsday_consumption"* = \[object Object\]
          - **Not:** Planet class is **Broken Planet**
          - **Not:** Planet class is **Class D (Geomorteus)**
      - **Then do:**
        - **The orbited body:**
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
        - **The orbited body:**
          - Set variable *"doomsday_consumption"* = \[object Object\]
          - Set variable *"doomsday_consumption"* = \[object Object\]
          - **Not:** Planet class is **Broken Planet**
      - **Then do:**
        - **The orbited body:**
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
        - **The orbited body:**
          - Set variable *"doomsday_consumption"* = \[object Object\]
          - **Not:** Planet class is **Broken Planet**
      - **Then do:**
        - **The orbited body:**
          - Destroy Colony: **yes**
          - Change Pc: Broken Planet
        - **For every country:**
          - **Where:**
            - **For any owned planet where:**
              - **Distance:**
                - Source: Event Target:DoomsdayMachinePlanet
                - Max Distance: at most 100
          - Trigger event [STH_galactic_features.6](https://www.stnewhorizons.org/ai/events/STH_galactic_features.6.md)
    - **If the following is true:**
      - **Any one of:**
        - **Not:** The orbited body exists
        - **The orbited body:**
          - Planet class is **Class D (Asteroid)** OR Planet class is **Broken Planet** OR Is Star:
    - **Then do:**
      - **If the following is true:**
        - **For any country where:**
          - **For any owned planet where:**
            - Is a colony
            - **Not:** Planet class is **Broken Planet**
      - **Then do:**
        - **Queue Actions:**
          - **Find Closest Planet:**
            - **Trigger:**
              - Id: STH Galactic Features.3.Trigger.1
              - Is a colony
              - The owner exists
              - **Not:** Planet class is **Broken Planet**
            - **Found Planet:**
              - Move To: THIS
              - Orbit Planet: THIS
      - **Otherwise:**
        - **Queue Actions:**
          - **Find Closest Planet:**
            - **Trigger:**
              - Id: STH Galactic Features.3.Trigger.2
              - **None of these:**
                - Planet class is **Class D (Asteroid)**
                - Planet class is **Broken Planet**
                - Is Star: **yes**
            - **Found Planet:**
              - Move To: THIS
              - Orbit Planet: THIS
- **If the following is true:**
  - **Not:** Global flag *"destroyed_doomsday"* is set
- **Then do:**
  - Trigger event [STH_galactic_features.3](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md) after 30 days (random delay up to 10 days)

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        any_owned_fleet = {
            NOT = {
                is_in_combat = yes
            }
            OR = {
                is_fleet_idle = yes
                exists = orbit
            }
        }
    }
    random_owned_fleet = {
        limit = {
            NOT = {
                is_in_combat = yes
            }
            OR = {
                is_fleet_idle = yes
                exists = orbit
            }
        }
        if = {
            limit = {
                exists = orbit
            }
            orbit = {
                random_list = {
                    10 = {
                        change_variable = {
                            which = doomsday_consumption
                            value = 15
                        }
                    }
                    10 = {
                        change_variable = {
                            which = doomsday_consumption
                            value = 25
                        }
                    }
                    10 = {
                        change_variable = {
                            which = doomsday_consumption
                            value = 35
                        }
                    }
                }
                save_event_target_as = doomsdayMachineConsumingPlanet
            }
            if = {
                limit = {
                    orbit = {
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
                orbit = {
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
                    orbit = {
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
                orbit = {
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
                    orbit = {
                        check_variable = {
                            which = doomsday_consumption
                            value >= 100
                        }
                        NOT = {
                            is_planet_class = pc_broken
                        }
                    }
                }
                orbit = {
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
        }
        if = {
            limit = {
                OR = {
                    NOT = {
                        exists = orbit
                    }
                    orbit = {
                        OR = {
                            is_planet_class = pc_asteroid
                            is_planet_class = pc_broken
                            is_star = yes
                        }
                    }
                }
            }
            if = {
                limit = {
                    any_country = {
                        any_owned_planet = {
                            is_colony = yes
                            NOT = {
                                is_planet_class = pc_broken
                            }
                        }
                    }
                }
                queue_actions = {
                    find_closest_planet = {
                        trigger = {
                            id = STH_galactic_features.3.trigger.1
                            is_colony = yes
                            exists = owner
                            NOT = {
                                is_planet_class = pc_broken
                            }
                        }
                        found_planet = {
                            move_to = THIS
                            orbit_planet = THIS
                        }
                    }
                }
            }
            else = {
                queue_actions = {
                    find_closest_planet = {
                        trigger = {
                            id = STH_galactic_features.3.trigger.2
                            NOR = {
                                is_planet_class = pc_asteroid
                                is_planet_class = pc_broken
                                is_star = yes
                            }
                        }
                        found_planet = {
                            move_to = THIS
                            orbit_planet = THIS
                        }
                    }
                }
            }
        }
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (3)

Events that fire this event:

- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1.md) (`STH_galactic_features.1`) - via its own effects (not a specific option)
- [`STH_galactic_features.3`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md) - via its own effects (not a specific option)
- [`STH_galactic_features.30`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.30.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [`STH_galactic_features.3`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md) - from the event's own effects (not a specific option)
- [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.4.md) (`STH_galactic_features.4`) - from the event's own effects (not a specific option)
- [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.5.md) (`STH_galactic_features.5`) - from the event's own effects (not a specific option)
- [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.6.md) (`STH_galactic_features.6`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1.md) (`STH_galactic_features.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1.md) (`STH_galactic_features.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2.md) (`STH_galactic_features.2`)
- depth 1: [`STH_galactic_features.3`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md) <- **this event**
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.4.md) (`STH_galactic_features.4`)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.5.md) (`STH_galactic_features.5`)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.6.md) (`STH_galactic_features.6`)
- depth 2: [`STH_galactic_features.30`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.30.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
