# Death of a Great Leader

- **Type:** Event
- **ID:** `paragon.550`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.550](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.550)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** Death of a Great Leader (text key `paragon.550.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leader_funeral` ([image](https://www.stnewhorizons.org/pictures/leader_funeral.webp))
- **Source file:** `paragon_events.txt`

## Description

Our great \[From.GetTitle\] \[From.GetName\] has passed away at the age of \[From.GetAge\] while in service to our empire. The people clamor for a memorial service to honor this leader's contribution to the \[Root.GetName\]. A grand event will give everyone closure, and bolster our ideals.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set leader flag *"funeral_option_private"*
  - Set variable *"num_funeral_options_added"* = 1
  - **If the following is true:**
    - Leader flag *"was_ruler_before_death"* is set
  - **Then do:**
    - Set leader flag *"funeral_option_public"*
    - Set variable *"num_funeral_options_added"* = 1
  - **Repeat while:**
    - `count = 3`
    - **Where:**
      - Set variable *"num_funeral_options_added"* = \[object Object\]
    - Set variable *"num_funeral_options_added"* = 1
    - **Randomly choose one of:**
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_public"* is set
        - Set leader flag *"funeral_option_public"*
      - **30:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_negative_traits"* is set
        - **Modifier:**
          - `factor = 0`
          - **Num Leader Traits:**
            - Value: fewer than 3
            - Negative: **yes**
            - Count Tiers: **yes**
        - Set leader flag *"funeral_option_negative_traits"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_materialist"* is set
        - **Modifier:**
          - `factor = 0`
          - **None of these:**
            - Has **Materialist** ethic
            - **The root scope:**
              - Is Materialist
        - **Modifier:**
          - `factor = 0`
          - **The species:**
            - Species class is **Mechanical** OR Species class is **Machine**
        - Set leader flag *"funeral_option_materialist"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_spiritualist"* is set
        - **Modifier:**
          - `factor = 0`
          - **None of these:**
            - Has **Spiritualist** ethic
            - **The root scope:**
              - Is Spiritualist
        - Set leader flag *"funeral_option_spiritualist"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_militarist"* is set
        - **Modifier:**
          - `factor = 0`
          - **None of these:**
            - Has **Militarist** ethic
            - **The root scope:**
              - Is Militarist
        - Set leader flag *"funeral_option_militarist"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_pacifist"* is set
        - **Modifier:**
          - `factor = 0`
          - **None of these:**
            - Has **Pacifist** ethic
            - **The root scope:**
              - Is Pacifist
        - Set leader flag *"funeral_option_pacifist"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_xenophobe"* is set
        - **Modifier:**
          - `factor = 0`
          - **None of these:**
            - Has **Xenophobe** ethic
            - **The root scope:**
              - Is Xenophobe
        - Set leader flag *"funeral_option_xenophobe"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_xenophile"* is set
        - **Modifier:**
          - `factor = 0`
          - **None of these:**
            - Has **Xenophile** ethic
            - **The root scope:**
              - Is Xenophile
        - Set leader flag *"funeral_option_xenophile"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_authoritarian"* is set
        - **Modifier:**
          - `factor = 0`
          - **None of these:**
            - Has **Authoritarian** ethic
            - **The root scope:**
              - Is Authoritarian
        - Set leader flag *"funeral_option_authoritarian"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_egalitarian"* is set
        - **Modifier:**
          - `factor = 0`
          - **None of these:**
            - Has **Egalitarian** ethic
            - **The root scope:**
              - Is Egalitarian
        - Set leader flag *"funeral_option_egalitarian"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_megacorp"* is set
        - **Modifier:**
          - `factor = 0`
          - **The root scope:**
            - Is not a Megacorp
        - Set leader flag *"funeral_option_megacorp"*
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Leader flag *"funeral_option_plantoid_fungoid"* is set
        - **Modifier:**
          - `factor = 0`
          - **The species:**
            - **None of these:**
              - Species class is **PLANT**
              - Species class is **FUN**
              - Species class is **PRE PLANT**
              - Species class is **PRE FUN**
        - **Modifier:**
          - `factor = 0`
          - **The root scope:**
            - **None of the following:**
              - **For any owned planet where:**
                - Is a colony
        - Set leader flag *"funeral_option_plantoid_fungoid"*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
from = {
    set_leader_flag = funeral_option_private
    set_variable = {
        which = num_funeral_options_added
        value = 1
    }
    if = {
        limit = {
            has_leader_flag = was_ruler_before_death
        }
        set_leader_flag = funeral_option_public
        change_variable = {
            which = num_funeral_options_added
            value = 1
        }
    }
    while = {
        count = 3
        limit = {
            check_variable = {
                which = num_funeral_options_added
                value < 3
            }
        }
        change_variable = {
            which = num_funeral_options_added
            value = 1
        }
        random_list = {
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_public
                }
                set_leader_flag = funeral_option_public
            }
            30 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_negative_traits
                }
                modifier = {
                    factor = 0
                    num_leader_traits = {
                        value < 3
                        negative = yes
                        count_tiers = yes
                    }
                }
                set_leader_flag = funeral_option_negative_traits
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_materialist
                }
                modifier = {
                    factor = 0
                    NOR = {
                        has_ethic = ethic_materialist
                        root = {
                            is_materialist = yes
                        }
                    }
                }
                modifier = {
                    factor = 0
                    species = {
                        OR = {
                            is_species_class = ROBOT
                            is_species_class = MACHINE
                        }
                    }
                }
                set_leader_flag = funeral_option_materialist
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_spiritualist
                }
                modifier = {
                    factor = 0
                    NOR = {
                        has_ethic = ethic_spiritualist
                        root = {
                            is_spiritualist = yes
                        }
                    }
                }
                set_leader_flag = funeral_option_spiritualist
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_militarist
                }
                modifier = {
                    factor = 0
                    NOR = {
                        has_ethic = ethic_militarist
                        root = {
                            is_militarist = yes
                        }
                    }
                }
                set_leader_flag = funeral_option_militarist
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_pacifist
                }
                modifier = {
                    factor = 0
                    NOR = {
                        has_ethic = ethic_pacifist
                        root = {
                            is_pacifist = yes
                        }
                    }
                }
                set_leader_flag = funeral_option_pacifist
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_xenophobe
                }
                modifier = {
                    factor = 0
                    NOR = {
                        has_ethic = ethic_xenophobe
                        root = {
                            is_xenophobe = yes
                        }
                    }
                }
                set_leader_flag = funeral_option_xenophobe
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_xenophile
                }
                modifier = {
                    factor = 0
                    NOR = {
                        has_ethic = ethic_xenophile
                        root = {
                            is_xenophile = yes
                        }
                    }
                }
                set_leader_flag = funeral_option_xenophile
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_authoritarian
                }
                modifier = {
                    factor = 0
                    NOR = {
                        has_ethic = ethic_authoritarian
                        root = {
                            is_authoritarian = yes
                        }
                    }
                }
                set_leader_flag = funeral_option_authoritarian
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_egalitarian
                }
                modifier = {
                    factor = 0
                    NOR = {
                        has_ethic = ethic_egalitarian
                        root = {
                            is_egalitarian = yes
                        }
                    }
                }
                set_leader_flag = funeral_option_egalitarian
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_megacorp
                }
                modifier = {
                    factor = 0
                    root = {
                        is_megacorp = no
                    }
                }
                set_leader_flag = funeral_option_megacorp
            }
            10 = {
                modifier = {
                    factor = 0
                    has_leader_flag = funeral_option_plantoid_fungoid
                }
                modifier = {
                    factor = 0
                    species = {
                        NOR = {
                            is_species_class = PLANT
                            is_species_class = FUN
                            is_species_class = PRE_PLANT
                            is_species_class = PRE_FUN
                        }
                    }
                }
                modifier = {
                    factor = 0
                    root = {
                        NOT = {
                            any_owned_planet = {
                                is_colony = yes
                            }
                        }
                    }
                }
                set_leader_flag = funeral_option_plantoid_fungoid
            }
        }
    }
}
```

## Options (13)

1. A private procession will suffice.
2. Let the masses mourn.
3. \[From.GetHeSheCap\] did nothing to deserve such honors.
4. Donate the body to science.
5. Chant for \[From.GetHisHer\] soul.
6. Plan a grand parade. Now.
7. Set up a foundation in \[From.GetHisHer\] name.
8. Keep it traditional.
9. Launch the deceased into space.
10. Erect an appropriate memorial.
11. A small commemoration will suffice.
12. Name a landmark in \[From.GetHisHer\] honor.
13. \[From.GetHisHerCap\] story does not have to end here...

## Option 1 of 13: A private procession will suffice.

Button text key: `paragon.550.b`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_private"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [paragon.552](https://www.stnewhorizons.org/ai/events/paragon.552.md)

### Triggers events

- [A Private Funeral](https://www.stnewhorizons.org/ai/events/paragon.552.md) (`paragon.552`)

## Option 2 of 13: Let the masses mourn.

Button text key: `paragon.550.a`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_public"* is set

### Effects

- **Inline Script:**
  - Script: Events/Resource Cost With Allow
  - $RESOURCE$ $VALUE|0$: Energy Credits
  - Amount: Value:Funeral Cost High
- ***Behind the scenes:***
  - Trigger event [paragon.551](https://www.stnewhorizons.org/ai/events/paragon.551.md)

### Triggers events

- [A Public Funeral](https://www.stnewhorizons.org/ai/events/paragon.551.md) (`paragon.551`)

## Option 3 of 13: \[From.GetHeSheCap\] did nothing to deserve such honors.

Button text key: `paragon.550.c`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_negative_traits"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [paragon.553](https://www.stnewhorizons.org/ai/events/paragon.553.md)

### Triggers events

- [An Awaited Death](https://www.stnewhorizons.org/ai/events/paragon.553.md) (`paragon.553`)

## Option 4 of 13: Donate the body to science.

Button text key: `paragon.550.d`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_materialist"* is set

### Effects

- **Icon:**
  - Icon: GFX Ethics Materialist
  - Materialist
- ***Behind the scenes:***
  - Trigger event [paragon.554](https://www.stnewhorizons.org/ai/events/paragon.554.md)

### Triggers events

- [From Matter to Matter](https://www.stnewhorizons.org/ai/events/paragon.554.md) (`paragon.554`)

## Option 5 of 13: Chant for \[From.GetHisHer\] soul.

Button text key: `paragon.550.e`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_spiritualist"* is set

### Effects

- **Icon:**
  - Icon: GFX Ethics Spiritualist
  - Spiritualist
- ***Behind the scenes:***
  - Trigger event [paragon.555](https://www.stnewhorizons.org/ai/events/paragon.555.md)

### Triggers events

- [A Somber Departure](https://www.stnewhorizons.org/ai/events/paragon.555.md) (`paragon.555`)

## Option 6 of 13: Plan a grand parade. Now.

Button text key: `paragon.550.f`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_militarist"* is set

### Effects

- **Icon:**
  - Icon: GFX Ethics Militarist
  - Militarist
- **Inline Script:**
  - Script: Events
  - `resource_cost_with_allow = true`
  - $RESOURCE$ $VALUE|0$: Energy Credits
  - Amount: Value:Funeral Cost Medium
- ***Behind the scenes:***
  - Trigger event [paragon.556](https://www.stnewhorizons.org/ai/events/paragon.556.md)

### Triggers events

- [A Distinguished Farewell](https://www.stnewhorizons.org/ai/events/paragon.556.md) (`paragon.556`)

## Option 7 of 13: Set up a foundation in \[From.GetHisHer\] name.

Button text key: `paragon.550.g`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_pacifist"* is set

### Effects

- **Icon:**
  - Icon: GFX Ethics Pacifist
  - Pacifist
- **Inline Script:**
  - Script: Events
  - `resource_cost_with_allow = true`
  - $RESOURCE$ $VALUE|0$: Energy Credits
  - Amount: Value:Funeral Cost Medium
- ***Behind the scenes:***
  - Trigger event [paragon.557](https://www.stnewhorizons.org/ai/events/paragon.557.md)

### Triggers events

- [Foundation](https://www.stnewhorizons.org/ai/events/paragon.557.md) (`paragon.557`)

## Option 8 of 13: Keep it traditional.

Button text key: `paragon.550.h`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_xenophobe"* is set

### Effects

- **Icon:**
  - Icon: GFX Ethics Xenophobe
  - Xenophobe
- **Inline Script:**
  - Script: Events
  - `resource_cost_with_allow = true`
  - $RESOURCE$ $VALUE|0$: Energy Credits
  - Amount: Value:Funeral Cost Low
- ***Behind the scenes:***
  - Trigger event [paragon.558](https://www.stnewhorizons.org/ai/events/paragon.558.md)

### Triggers events

- [A Traditional Funeral](https://www.stnewhorizons.org/ai/events/paragon.558.md) (`paragon.558`)

## Option 9 of 13: Launch the deceased into space.

Button text key: `paragon.550.i`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_xenophile"* is set

### Effects

- **Icon:**
  - Icon: GFX Ethics Xenophile
  - Xenophile
- **Inline Script:**
  - Script: Events
  - `resource_cost_with_allow = true`
  - $RESOURCE$ $VALUE|0$: Energy Credits
  - Amount: Value:Funeral Cost Low
- ***Behind the scenes:***
  - Trigger event [paragon.559](https://www.stnewhorizons.org/ai/events/paragon.559.md)

### Triggers events

- [Silent Voyage](https://www.stnewhorizons.org/ai/events/paragon.559.md) (`paragon.559`)

## Option 10 of 13: Erect an appropriate memorial.

Button text key: `paragon.550.j`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_authoritarian"* is set

### Effects

- **Icon:**
  - Icon: GFX Ethics Authoritarian
  - Authoritarian
- **Inline Script:**
  - Script: Events
  - `resource_cost_with_allow = true`
  - $RESOURCE$ $VALUE|0$: Energy Credits
  - Amount: Value:Funeral Cost Medium
- ***Behind the scenes:***
  - Trigger event [paragon.560](https://www.stnewhorizons.org/ai/events/paragon.560.md)

### Triggers events

- [A Towering Figure](https://www.stnewhorizons.org/ai/events/paragon.560.md) (`paragon.560`)

## Option 11 of 13: A small commemoration will suffice.

Button text key: `paragon.550.k`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_egalitarian"* is set

### Effects

- **Icon:**
  - Icon: GFX Ethics Egalitarian
  - Egalitarian
- ***Behind the scenes:***
  - Trigger event [paragon.561](https://www.stnewhorizons.org/ai/events/paragon.561.md)

### Triggers events

- [Name on the Wall](https://www.stnewhorizons.org/ai/events/paragon.561.md) (`paragon.561`)

## Option 12 of 13: Name a landmark in \[From.GetHisHer\] honor.

Button text key: `paragon.550.l`

### Shows if

The option is only shown if:

- Has authority type **Corporate**

### Effects

- **Inline Script:**
  - Script: Events
  - `resource_cost_with_allow = true`
  - $RESOURCE$ $VALUE|0$: Energy Credits
  - Amount: Value:Funeral Cost Medium
- ***Behind the scenes:***
  - Trigger event [paragon.562](https://www.stnewhorizons.org/ai/events/paragon.562.md)

### Triggers events

- [Landmark](https://www.stnewhorizons.org/ai/events/paragon.562.md) (`paragon.562`)

## Option 13 of 13: \[From.GetHisHerCap\] story does not have to end here...

Button text key: `paragon.550.m`

### Shows if

The option is only shown if:

- **The source:**
  - Leader flag *"funeral_option_plantoid_fungoid"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [paragon.563](https://www.stnewhorizons.org/ai/events/paragon.563.md)

### Triggers events

- [New Life](https://www.stnewhorizons.org/ai/events/paragon.563.md) (`paragon.563`)

## Triggered By (1)

Events that fire this event:

- [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md) - via its own effects (not a specific option)

## Triggers (13)

Events this event fires:

- [A Public Funeral](https://www.stnewhorizons.org/ai/events/paragon.551.md) (`paragon.551`) - from option 2
- [A Private Funeral](https://www.stnewhorizons.org/ai/events/paragon.552.md) (`paragon.552`) - from option 1
- [An Awaited Death](https://www.stnewhorizons.org/ai/events/paragon.553.md) (`paragon.553`) - from option 3
- [From Matter to Matter](https://www.stnewhorizons.org/ai/events/paragon.554.md) (`paragon.554`) - from option 4
- [A Somber Departure](https://www.stnewhorizons.org/ai/events/paragon.555.md) (`paragon.555`) - from option 5
- [A Distinguished Farewell](https://www.stnewhorizons.org/ai/events/paragon.556.md) (`paragon.556`) - from option 6
- [Foundation](https://www.stnewhorizons.org/ai/events/paragon.557.md) (`paragon.557`) - from option 7
- [A Traditional Funeral](https://www.stnewhorizons.org/ai/events/paragon.558.md) (`paragon.558`) - from option 8
- [Silent Voyage](https://www.stnewhorizons.org/ai/events/paragon.559.md) (`paragon.559`) - from option 9
- [A Towering Figure](https://www.stnewhorizons.org/ai/events/paragon.560.md) (`paragon.560`) - from option 10
- [Name on the Wall](https://www.stnewhorizons.org/ai/events/paragon.561.md) (`paragon.561`) - from option 11
- [Landmark](https://www.stnewhorizons.org/ai/events/paragon.562.md) (`paragon.562`) - from option 12
- [New Life](https://www.stnewhorizons.org/ai/events/paragon.563.md) (`paragon.563`) - from option 13

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) <- **this event**

## Flags set by this event

`funeral_option_authoritarian`, `funeral_option_egalitarian`, `funeral_option_materialist`, `funeral_option_megacorp`, `funeral_option_militarist`, `funeral_option_negative_traits`, `funeral_option_pacifist`, `funeral_option_plantoid_fungoid`, `funeral_option_private`, `funeral_option_public`, `funeral_option_spiritualist`, `funeral_option_xenophile`, `funeral_option_xenophobe`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
