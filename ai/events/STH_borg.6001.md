# Hostile vessel captured

- **Type:** Event
- **ID:** `STH_borg.6001`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6001](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Hostile vessel captured (text key `STH_borg.6001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip2` ([image](https://www.stnewhorizons.org/pictures/assimilation2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Tactical drones from \[borg_assimilator_vessel.GetName\] have successfully overrun the \[borg_invaded_ship.GetName\]'s defenses and will soon have complete control over its systems. The ship, crew, and technology will adapt to service us. Resistance is futile. Full assimilation of the vessel will take place at \[Root.Capital.GetName\], giving the collective access to a new tactical asset. Alternatively we can disassemble the vessel and use the core components to service the Collective. Combining the parts with further assimilated vessels could allow creation of a Borg cube. We await further instruction.

**Condition** (this text is used if):

- **Target "borg invaded ship":**
  - **Not:** Ship flag *"marked_for_assimilation"* is set

## Description variant 2 of 2

The recently captured alien vessel designated \[borg_invaded_ship.GetName\] is now ready for full assimilation. The ship, crew, and technology will adapt to service us. Resistance is futile. Full assimilation of the vessel will take place at \[Root.Capital.GetName\], giving the collective access to a new tactical asset. Alternatively we can disassemble the vessel and use the core components to service the Collective. Combining the parts with further assimilated vessels could allow creation of a Borg cube. We await further instruction.

**Condition** (this text is used if):

- **Target "borg invaded ship":**
  - Ship flag *"marked_for_assimilation"* is set

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Is an Assimilator empire
- **For any owned ship where:**
  - Ship flag *"marked_for_assimilation"* is set
  - **Not:** Ship flag *"marked_assimilation_delay"* is set
  - Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_borg.6001 = ship assimilation"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"marked_for_assimilation"* is set
    - **Not:** Ship flag *"marked_assimilation_delay"* is set
    - Is In Combat: **no**
  - *Log: "STH_borg.6001 - \[THIS.GetName\]"*
  - Remember this as target *"borg_invaded_ship"*
  - **If the following is true:**
    - **The owner:**
      - **Not:** Is the same as The root scope
  - **Then do:**
    - **Randomly choose one of:**
      - **33:**
        - **Assimilate Leader:**
          - Assimilator: Root
      - **67:**

## Options (8)

1. The vessel will service us.
2. Disassemble the vessel.
3. Assimilate the vessel's technology and crew.
4. Finish construction of new Cube.
5. Continue construction of new Cube. Completion draws near.
6. Continue construction of new Cube.
7. Prepare for construction of a Cube.
8. Prepare for construction of a Cube.

## Option 1 of 8: The vessel will service us.

Button text key: `STH_borg.6001.a`

### Effects

- **If the following is true:**
  - **Target "borg invaded ship":**
    - Is Large Ship Size: **yes**
- **Then do:**
  - **Target "borg invaded ship":**
    - Destroy Ship: THIS
  - Trigger event [STH_borg.60021](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) after 30 days (random delay up to 10 days)
- **Otherwise, if:**
  - **Target "borg invaded ship":**
    - Is Medium Ship Size: **yes**
- **Then do:**
  - **Target "borg invaded ship":**
    - Destroy Ship: THIS
  - Trigger event [STH_borg.60020](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) after 30 days (random delay up to 10 days)
- **Otherwise:**
  - **Target "borg invaded ship":**
    - Destroy Ship: THIS
  - Trigger event [STH_borg.6002](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) after 30 days (random delay up to 10 days)

### Triggers events

- [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) (`STH_borg.6002`)
- [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) (`STH_borg.60020`)
- [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) (`STH_borg.60021`)

## Option 2 of 8: Disassemble the vessel.

Button text key: `STH_borg.6001.b`

### Effects

- **If the following is true:**
  - **Target "borg invaded ship":**
    - Is Large Ship Size: **yes**
- **Then do:**
  - Gain Alloys +500, Dilithium +150, Trained Officers +200
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 1`
    - `min = 1000`
    - `max = 1000`
- **Otherwise, if:**
  - **Target "borg invaded ship":**
    - Is Medium Ship Size: **yes**
- **Then do:**
  - Gain Alloys +250, Dilithium +75, Trained Officers +100
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 1`
    - `min = 500`
    - `max = 500`
- **Otherwise:**
  - Gain Alloys +100, Dilithium +25, Trained Officers +50
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 1`
    - `min = 200`
    - `max = 200`
- **Target "borg invaded ship":**
  - Destroy Ship: THIS

## Option 3 of 8: Assimilate the vessel's technology and crew.

Button text key: `STH_borg.6001.c`

### Effects

- **If the following is true:**
  - **Target "borg invaded ship":**
    - Is Large Ship Size: **yes**
- **Then do:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 1`
    - `min = 1000`
    - `max = 1000`
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 1`
    - `min = 500`
    - `max = 500`
  - Gain Trained Officers +100
- **Otherwise, if:**
  - **Target "borg invaded ship":**
    - Is Medium Ship Size: **yes**
- **Then do:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 1`
    - `min = 500`
    - `max = 500`
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 1`
    - `min = 250`
    - `max = 250`
  - Gain Trained Officers +50
- **Otherwise:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 1`
    - `min = 250`
    - `max = 250`
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 1`
    - `min = 100`
    - `max = 100`
  - Gain Trained Officers +25
- **Target "borg invaded ship":**
  - Destroy Ship: THIS

## Option 4 of 8: Finish construction of new Cube.

Button text key: `STH_borg.6001.g`

### Shows if

The option is only shown if:

- Has researched **The Solidity of the Cube**
- **Any one of:**
  - **All of:**
    - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
    - **Target "borg invaded ship":**
      - Is Large Ship Size: **yes**
  - **All of:**
    - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
    - **Target "borg invaded ship":**
      - Is Medium Ship Size: **yes**
  - **All of:**
    - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
    - **Target "borg invaded ship":**
      - **None of these:**
        - Is Large Ship Size: **yes**
        - Is Medium Ship Size: **yes**

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
OR = {
    AND = {
        check_variable = {
            which = borg_cube_assembly_progress
            value >= 16
        }
        event_target:borg_invaded_ship = {
            is_large_ship_size = yes
        }
    }
    AND = {
        check_variable = {
            which = borg_cube_assembly_progress
            value >= 18
        }
        event_target:borg_invaded_ship = {
            is_medium_ship_size = yes
        }
    }
    AND = {
        check_variable = {
            which = borg_cube_assembly_progress
            value >= 19
        }
        event_target:borg_invaded_ship = {
            NOR = {
                is_large_ship_size = yes
                is_medium_ship_size = yes
            }
        }
    }
}
```

### Effects

- Trigger event [STH_borg.6009](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

### Triggers events

- [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

## Option 5 of 8: Continue construction of new Cube. Completion draws near.

Button text key: `STH_borg.6001.f`

### Shows if

The option is only shown if:

- Has researched **The Solidity of the Cube**
- Set variable *"borg_cube_assembly_progress"* = \[object Object\]
- **None of the following:**
  - **Any one of:**
    - **All of:**
      - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
      - **Target "borg invaded ship":**
        - Is Large Ship Size: **yes**
    - **All of:**
      - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
      - **Target "borg invaded ship":**
        - Is Medium Ship Size: **yes**
    - **All of:**
      - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
      - **Target "borg invaded ship":**
        - **None of these:**
          - Is Large Ship Size: **yes**
          - Is Medium Ship Size: **yes**

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
check_variable = {
    which = borg_cube_assembly_progress
    value >= 10
}
NOT = {
    OR = {
        AND = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 16
            }
            event_target:borg_invaded_ship = {
                is_large_ship_size = yes
            }
        }
        AND = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 18
            }
            event_target:borg_invaded_ship = {
                is_medium_ship_size = yes
            }
        }
        AND = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 19
            }
            event_target:borg_invaded_ship = {
                NOR = {
                    is_large_ship_size = yes
                    is_medium_ship_size = yes
                }
            }
        }
    }
}
```

### Effects

- Trigger event [STH_borg.6009](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

### Triggers events

- [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

## Option 6 of 8: Continue construction of new Cube.

Button text key: `STH_borg.6001.e`

### Shows if

The option is only shown if:

- Has researched **The Solidity of the Cube**
- Set variable *"borg_cube_assembly_progress"* = \[object Object\]
- **None of the following:**
  - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
- **None of the following:**
  - **Any one of:**
    - **All of:**
      - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
      - **Target "borg invaded ship":**
        - Is Large Ship Size: **yes**
    - **All of:**
      - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
      - **Target "borg invaded ship":**
        - Is Medium Ship Size: **yes**
    - **All of:**
      - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
      - **Target "borg invaded ship":**
        - **None of these:**
          - Is Large Ship Size: **yes**
          - Is Medium Ship Size: **yes**

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
check_variable = {
    which = borg_cube_assembly_progress
    value >= 5
}
NOT = {
    check_variable = {
        which = borg_cube_assembly_progress
        value >= 10
    }
}
NOT = {
    OR = {
        AND = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 16
            }
            event_target:borg_invaded_ship = {
                is_large_ship_size = yes
            }
        }
        AND = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 18
            }
            event_target:borg_invaded_ship = {
                is_medium_ship_size = yes
            }
        }
        AND = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 19
            }
            event_target:borg_invaded_ship = {
                NOR = {
                    is_large_ship_size = yes
                    is_medium_ship_size = yes
                }
            }
        }
    }
}
```

### Effects

- Trigger event [STH_borg.6009](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

### Triggers events

- [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

## Option 7 of 8: Prepare for construction of a Cube.

Button text key: `STH_borg.6001.d`

### Shows if

The option is only shown if:

- Has researched **The Solidity of the Cube**
- Is Variable Set: Borg Cube Assembly Progress
- **None of the following:**
  - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
- **None of the following:**
  - **Any one of:**
    - **All of:**
      - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
      - **Target "borg invaded ship":**
        - Is Large Ship Size: **yes**
    - **All of:**
      - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
      - **Target "borg invaded ship":**
        - Is Medium Ship Size: **yes**
    - **All of:**
      - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
      - **Target "borg invaded ship":**
        - **None of these:**
          - Is Large Ship Size: **yes**
          - Is Medium Ship Size: **yes**

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
NOT = {
    check_variable = {
        which = borg_cube_assembly_progress
        value >= 5
    }
}
NOT = {
    OR = {
        AND = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 16
            }
            event_target:borg_invaded_ship = {
                is_large_ship_size = yes
            }
        }
        AND = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 18
            }
            event_target:borg_invaded_ship = {
                is_medium_ship_size = yes
            }
        }
        AND = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 19
            }
            event_target:borg_invaded_ship = {
                NOR = {
                    is_large_ship_size = yes
                    is_medium_ship_size = yes
                }
            }
        }
    }
}
```

### Effects

- Trigger event [STH_borg.6009](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

### Triggers events

- [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

## Option 8 of 8: Prepare for construction of a Cube.

Button text key: `STH_borg.6001.d`

### Shows if

The option is only shown if:

- Has researched **The Solidity of the Cube**
- **Not:** Is Variable Set: Borg Cube Assembly Progress

### Effects

- Trigger event [STH_borg.6009](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

### Triggers events

- [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)

## Triggered By (2)

Events that fire this event:

- [\[This.GetName\] Under Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.7051.md) (`STH_borg.7051`) - via option 1 "Engage Assimilation Directive."
- [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) (`STH_borg.6002`) - from option 1
- [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md) - from option 4, option 5, option 6, option 7, option 8
- [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) (`STH_borg.60020`) - from option 1
- [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) (`STH_borg.60021`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md)
- depth 1: [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`) <- **this event**
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) (`STH_borg.6002`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) (`STH_borg.60020`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) (`STH_borg.60021`)
- depth 2: [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)
- depth 3: [Cube ready for deployment](https://www.stnewhorizons.org/ai/events/STH_borg.6004.md) (`STH_borg.6004`)
- depth 2: [\[This.GetName\] Under Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.7051.md) (`STH_borg.7051`)
- depth 3: [`STH_borg.7050`](https://www.stnewhorizons.org/ai/events/STH_borg.7050.md)
- depth 3: [\[This.GetName\] Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) (`STH_borg.7052`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
