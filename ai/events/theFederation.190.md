# Re-negotiate a Neutral Zone

- **Type:** Event
- **ID:** `theFederation.190`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.190](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.190)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Re-negotiate a Neutral Zone (text key `theFederation.190.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The opportunity has come up to re-look at the borders of the Neutral zones set up across our borders. Systems that border the existing Zone and the other empire will be incorporated into the existing zone.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"neutralZoneFor:@Root"* is set
    - **Not:** Is the same as Root
  - Remember this as target *"neutralZoneCountry"*
  - *Log: "neutralZoneCountry = \[This.GetName\]"*
- **Random Neighbor Country:**
  - **Where:**
    - **For any neighboring country where:**
      - Is AI-controlled
      - Country flag *"neutralZoneFor:@Prev"* is set
  - Remember this as target *"neutralZoneOtherCountry"*
  - *Log: "neutralZoneOtherCountry = \[This.GetName\]"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"tng_neutral_zone"* is set
    - **Not:** Is the same as Root
  - Remember this as target *"tng_neutralZoneCountry"*
  - *Log: "TNG neutralZoneCountry = \[This.GetName\]"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"dmz_zone_country"* is set
    - **Not:** Is the same as Root
  - Remember this as target *"dmzzoneCountry"*
  - *Log: "dmzzoneCountry = \[This.GetName\]"*

## Options (5)

1. \[neutralZoneOtherCountry.GetName\].
2. \[tng_neutralZoneCountry.GetName\].
3. \[dmzzoneCountry.GetName\].
4. Refresh list.
5. Back.

## Option 1 of 5: \[neutralZoneOtherCountry.GetName\].

Button text key: `theFederation.190.a`

### Shows if

The option is only shown if:

- Target "neutralZoneCountry" exists

### Effects

- **For every system:**
  - **Where:**
    - **Any one of:**
      - **All of:**
        - Is owned by Target "neutralZoneOtherCountry"
        - **Any Neighbor System:**
          - Is owned by The root scope
      - **All of:**
        - Is owned by The root scope
        - **Any Neighbor System:**
          - Is owned by Target "neutralZoneOtherCountry"
  - Set variable *"friendlyNeighbours"* = 0
  - **Every Neighbor System:**
    - **Where:**
      - Is owned by The previous scope -> The owner
    - **The previous scope:**
      - Set variable *"friendlyNeighbours"* = 1
  - Set variable *"unfriendlyNeighbours"* = 0
  - **Every Neighbor System:**
    - **Where:**
      - **Not:** Is owned by The previous scope -> The owner
      - Is owned by The root scope -> FROM OR Is owned by The root scope
    - **The previous scope:**
      - Set variable *"unfriendlyNeighbours"* = 1
  - **Pick a random system:**
    - **Where:**
      - **Any one of:**
        - **All of:**
          - Is owned by Target "neutralZoneOtherCountry"
          - **Any Neighbor System:**
            - Is owned by The root scope
        - **All of:**
          - Is owned by The root scope
          - **Any Neighbor System:**
            - Is owned by Target "neutralZoneOtherCountry"
      - Set variable *"unfriendlyNeighbours"* = \[object Object\]
      - **None of the following:**
        - **Any System Planet:**
          - **Any one of:**
            - Is the capital world
            - Is the homeworld
            - **The root scope:**
              - **Any Owned Pop Species:**
                - **Any one of:**
                  - **Has Citizenship Type:**
                    - Empire: Root
                    - Type: Full Citizenship
                  - **Has Citizenship Type:**
                    - Empire: Root
                    - Type: Designated Unit
                  - **Has Citizenship Type:**
                    - Empire: Root
                    - Type: Bio-Trophy
                - **All of:**
                  - The home planet exists
                  - **The home planet:**
                    - Is the same as Three scopes back
            - **The root scope -> FROM:**
              - **Any Owned Pop Species:**
                - **Any one of:**
                  - **Has Citizenship Type:**
                    - Empire: Root.FROM
                    - Type: Full Citizenship
                  - **Has Citizenship Type:**
                    - Empire: Root.FROM
                    - Type: Designated Unit
                  - **Has Citizenship Type:**
                    - Empire: Root.FROM
                    - Type: Bio-Trophy
                - **All of:**
                  - The home planet exists
                  - **The home planet:**
                    - Is the same as Three scopes back
    - Set star flag *"neutralFrom:@This.Owner"*
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "neutralZoneCountry"
    - **Otherwise:**
      - **Create Starbase:**
        - Size: Outpost
        - Owner: Event Target:NeutralZoneCountry
    - **Every System Planet:**
      - **Where:**
        - Has an owner
      - Transfer ownership to: Target "neutralZoneCountry"
  - **For every system:**
    - Set variable *"friendlyNeighbours"* = 0
    - Set variable *"unfriendlyNeighbours"* = 0

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
every_system = {
    limit = {
        OR = {
            AND = {
                is_owned_by = event_target:neutralZoneOtherCountry
                any_neighbor_system = {
                    is_owned_by = root
                }
            }
            AND = {
                is_owned_by = root
                any_neighbor_system = {
                    is_owned_by = event_target:neutralZoneOtherCountry
                }
            }
        }
    }
    set_variable = {
        which = friendlyNeighbours
        value = 0
    }
    every_neighbor_system = {
        limit = {
            is_owned_by = prev.owner
        }
        prev = {
            change_variable = {
                which = friendlyNeighbours
                value = 1
            }
        }
    }
    set_variable = {
        which = unfriendlyNeighbours
        value = 0
    }
    every_neighbor_system = {
        limit = {
            NOT = {
                is_owned_by = prev.owner
            }
            OR = {
                is_owned_by = root.FROM
                is_owned_by = root
            }
        }
        prev = {
            change_variable = {
                which = unfriendlyNeighbours
                value = 1
            }
        }
    }
    random_system = {
        limit = {
            OR = {
                AND = {
                    is_owned_by = event_target:neutralZoneOtherCountry
                    any_neighbor_system = {
                        is_owned_by = root
                    }
                }
                AND = {
                    is_owned_by = root
                    any_neighbor_system = {
                        is_owned_by = event_target:neutralZoneOtherCountry
                    }
                }
            }
            check_variable = {
                which = unfriendlyNeighbours
                value > 2
            }
            NOT = {
                any_system_planet = {
                    OR = {
                        is_capital = yes
                        is_homeworld = yes
                        root = {
                            any_owned_pop_species = {
                                OR = {
                                    has_citizenship_type = {
                                        country = Root
                                        type = citizenship_full
                                    }
                                    has_citizenship_type = {
                                        country = Root
                                        type = citizenship_full_machine
                                    }
                                    has_citizenship_type = {
                                        country = Root
                                        type = citizenship_organic_trophy
                                    }
                                }
                                AND = {
                                    exists = home_planet
                                    home_planet = {
                                        is_same_value = prevprevprev
                                    }
                                }
                            }
                        }
                        root.FROM = {
                            any_owned_pop_species = {
                                OR = {
                                    has_citizenship_type = {
                                        country = root.FROM
                                        type = citizenship_full
                                    }
                                    has_citizenship_type = {
                                        country = root.FROM
                                        type = citizenship_full_machine
                                    }
                                    has_citizenship_type = {
                                        country = root.FROM
                                        type = citizenship_organic_trophy
                                    }
                                }
                                AND = {
                                    exists = home_planet
                                    home_planet = {
                                        is_same_value = prevprevprev
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        set_star_flag = neutralFrom:@This.Owner
        if = {
            limit = {
                exists = starbase
            }
            starbase = {
                set_owner = event_target:neutralZoneCountry
            }
        }
        else = {
            create_starbase = {
                size = starbase_outpost
                owner = event_target:neutralZoneCountry
            }
        }
        every_system_planet = {
            limit = {
                has_owner = yes
            }
            set_owner = event_target:neutralZoneCountry
        }
    }
    every_system = {
        set_variable = {
            which = friendlyNeighbours
            value = 0
        }
        set_variable = {
            which = unfriendlyNeighbours
            value = 0
        }
    }
}
```

### Flags set

`neutralFrom:@This.Owner`

## Option 2 of 5: \[tng_neutralZoneCountry.GetName\].

Button text key: `theFederation.190.b`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- **For any country where:**
  - Country flag *"tng_neutral_zone"* is set

### Effects

- **For every system:**
  - **Where:**
    - **Any one of:**
      - **All of:**
        - Is owned by Target "romulan star empire"
        - **Any Neighbor System:**
          - Is owned by The root scope
      - **All of:**
        - Is owned by The root scope
        - **Any Neighbor System:**
          - Is owned by Target "romulan star empire"
  - Set variable *"friendlyNeighbours"* = 0
  - **Every Neighbor System:**
    - **Where:**
      - Is owned by The previous scope -> The owner
    - **The previous scope:**
      - Set variable *"friendlyNeighbours"* = 1
  - Set variable *"unfriendlyNeighbours"* = 0
  - **Every Neighbor System:**
    - **Where:**
      - **Not:** Is owned by The previous scope -> The owner
      - Is owned by The root scope -> FROM OR Is owned by The root scope
    - **The previous scope:**
      - Set variable *"unfriendlyNeighbours"* = 1
  - **Pick a random system:**
    - **Where:**
      - **Any one of:**
        - **All of:**
          - Is owned by Target "romulan star empire"
          - **Any Neighbor System:**
            - Is owned by The root scope
        - **All of:**
          - Is owned by The root scope
          - **Any Neighbor System:**
            - Is owned by Target "romulan star empire"
      - Set variable *"unfriendlyNeighbours"* = \[object Object\]
      - **None of the following:**
        - **Any System Planet:**
          - **Any one of:**
            - Is the capital world
            - Is the homeworld
            - **The root scope:**
              - **Any Owned Pop Species:**
                - **Any one of:**
                  - **Has Citizenship Type:**
                    - Empire: Root
                    - Type: Full Citizenship
                  - **Has Citizenship Type:**
                    - Empire: Root
                    - Type: Designated Unit
                  - **Has Citizenship Type:**
                    - Empire: Root
                    - Type: Bio-Trophy
                - **All of:**
                  - The home planet exists
                  - **The home planet:**
                    - Is the same as Three scopes back
            - **The root scope -> FROM:**
              - **Any Owned Pop Species:**
                - **Any one of:**
                  - **Has Citizenship Type:**
                    - Empire: Root.FROM
                    - Type: Full Citizenship
                  - **Has Citizenship Type:**
                    - Empire: Root.FROM
                    - Type: Designated Unit
                  - **Has Citizenship Type:**
                    - Empire: Root.FROM
                    - Type: Bio-Trophy
                - **All of:**
                  - The home planet exists
                  - **The home planet:**
                    - Is the same as Three scopes back
    - Set star flag *"tng_neutralFrom:@This.Owner"*
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "tng neutralZoneCountry"
    - **Otherwise:**
      - **Create Starbase:**
        - Size: Outpost
        - Owner: Event Target:Tng NeutralZoneCountry
    - **Every System Planet:**
      - **Where:**
        - Has an owner
      - Transfer ownership to: Target "tng neutralZoneCountry"
  - **For every system:**
    - Set variable *"friendlyNeighbours"* = 0
    - Set variable *"unfriendlyNeighbours"* = 0

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
every_system = {
    limit = {
        OR = {
            AND = {
                is_owned_by = event_target:romulan_star_empire
                any_neighbor_system = {
                    is_owned_by = root
                }
            }
            AND = {
                is_owned_by = root
                any_neighbor_system = {
                    is_owned_by = event_target:romulan_star_empire
                }
            }
        }
    }
    set_variable = {
        which = friendlyNeighbours
        value = 0
    }
    every_neighbor_system = {
        limit = {
            is_owned_by = prev.owner
        }
        prev = {
            change_variable = {
                which = friendlyNeighbours
                value = 1
            }
        }
    }
    set_variable = {
        which = unfriendlyNeighbours
        value = 0
    }
    every_neighbor_system = {
        limit = {
            NOT = {
                is_owned_by = prev.owner
            }
            OR = {
                is_owned_by = root.FROM
                is_owned_by = root
            }
        }
        prev = {
            change_variable = {
                which = unfriendlyNeighbours
                value = 1
            }
        }
    }
    random_system = {
        limit = {
            OR = {
                AND = {
                    is_owned_by = event_target:romulan_star_empire
                    any_neighbor_system = {
                        is_owned_by = root
                    }
                }
                AND = {
                    is_owned_by = root
                    any_neighbor_system = {
                        is_owned_by = event_target:romulan_star_empire
                    }
                }
            }
            check_variable = {
                which = unfriendlyNeighbours
                value > 2
            }
            NOT = {
                any_system_planet = {
                    OR = {
                        is_capital = yes
                        is_homeworld = yes
                        root = {
                            any_owned_pop_species = {
                                OR = {
                                    has_citizenship_type = {
                                        country = Root
                                        type = citizenship_full
                                    }
                                    has_citizenship_type = {
                                        country = Root
                                        type = citizenship_full_machine
                                    }
                                    has_citizenship_type = {
                                        country = Root
                                        type = citizenship_organic_trophy
                                    }
                                }
                                AND = {
                                    exists = home_planet
                                    home_planet = {
                                        is_same_value = prevprevprev
                                    }
                                }
                            }
                        }
                        root.FROM = {
                            any_owned_pop_species = {
                                OR = {
                                    has_citizenship_type = {
                                        country = root.FROM
                                        type = citizenship_full
                                    }
                                    has_citizenship_type = {
                                        country = root.FROM
                                        type = citizenship_full_machine
                                    }
                                    has_citizenship_type = {
                                        country = root.FROM
                                        type = citizenship_organic_trophy
                                    }
                                }
                                AND = {
                                    exists = home_planet
                                    home_planet = {
                                        is_same_value = prevprevprev
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        set_star_flag = tng_neutralFrom:@This.Owner
        if = {
            limit = {
                exists = starbase
            }
            starbase = {
                set_owner = event_target:tng_neutralZoneCountry
            }
        }
        else = {
            create_starbase = {
                size = starbase_outpost
                owner = event_target:tng_neutralZoneCountry
            }
        }
        every_system_planet = {
            limit = {
                has_owner = yes
            }
            set_owner = event_target:tng_neutralZoneCountry
        }
    }
    every_system = {
        set_variable = {
            which = friendlyNeighbours
            value = 0
        }
        set_variable = {
            which = unfriendlyNeighbours
            value = 0
        }
    }
}
```

### Flags set

`tng_neutralFrom:@This.Owner`

## Option 3 of 5: \[dmzzoneCountry.GetName\].

Button text key: `theFederation.190.c`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- **For any country where:**
  - Country flag *"tng_neutral_zone"* is set

### Effects

- **For every system:**
  - **Where:**
    - **Any one of:**
      - **All of:**
        - Is owned by Target "romulan star empire"
        - **Any Neighbor System:**
          - Is owned by The root scope
      - **All of:**
        - Is owned by The root scope
        - **Any Neighbor System:**
          - Is owned by Target "romulan star empire"
  - Set variable *"friendlyNeighbours"* = 0
  - **Every Neighbor System:**
    - **Where:**
      - Is owned by The previous scope -> The owner
    - **The previous scope:**
      - Set variable *"friendlyNeighbours"* = 1
  - Set variable *"unfriendlyNeighbours"* = 0
  - **Every Neighbor System:**
    - **Where:**
      - **Not:** Is owned by The previous scope -> The owner
      - Is owned by The root scope -> FROM OR Is owned by The root scope
    - **The previous scope:**
      - Set variable *"unfriendlyNeighbours"* = 1
  - **Pick a random system:**
    - **Where:**
      - **Any one of:**
        - **All of:**
          - Is owned by Target "romulan star empire"
          - **Any Neighbor System:**
            - Is owned by The root scope
        - **All of:**
          - Is owned by The root scope
          - **Any Neighbor System:**
            - Is owned by Target "romulan star empire"
      - Set variable *"unfriendlyNeighbours"* = \[object Object\]
      - **None of the following:**
        - **Any System Planet:**
          - **Any one of:**
            - Is the capital world
            - Is the homeworld
            - **The root scope:**
              - **Any Owned Pop Species:**
                - **Any one of:**
                  - **Has Citizenship Type:**
                    - Empire: Root
                    - Type: Full Citizenship
                  - **Has Citizenship Type:**
                    - Empire: Root
                    - Type: Designated Unit
                  - **Has Citizenship Type:**
                    - Empire: Root
                    - Type: Bio-Trophy
                - **All of:**
                  - The home planet exists
                  - **The home planet:**
                    - Is the same as Three scopes back
            - **The root scope -> FROM:**
              - **Any Owned Pop Species:**
                - **Any one of:**
                  - **Has Citizenship Type:**
                    - Empire: Root.FROM
                    - Type: Full Citizenship
                  - **Has Citizenship Type:**
                    - Empire: Root.FROM
                    - Type: Designated Unit
                  - **Has Citizenship Type:**
                    - Empire: Root.FROM
                    - Type: Bio-Trophy
                - **All of:**
                  - The home planet exists
                  - **The home planet:**
                    - Is the same as Three scopes back
    - Set star flag *"tng_neutralFrom:@This.Owner"*
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "tng neutralZoneCountry"
    - **Otherwise:**
      - **Create Starbase:**
        - Size: Outpost
        - Owner: Event Target:Tng NeutralZoneCountry
    - **Every System Planet:**
      - **Where:**
        - Has an owner
      - Transfer ownership to: Target "tng neutralZoneCountry"
  - **For every system:**
    - Set variable *"friendlyNeighbours"* = 0
    - Set variable *"unfriendlyNeighbours"* = 0

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
every_system = {
    limit = {
        OR = {
            AND = {
                is_owned_by = event_target:romulan_star_empire
                any_neighbor_system = {
                    is_owned_by = root
                }
            }
            AND = {
                is_owned_by = root
                any_neighbor_system = {
                    is_owned_by = event_target:romulan_star_empire
                }
            }
        }
    }
    set_variable = {
        which = friendlyNeighbours
        value = 0
    }
    every_neighbor_system = {
        limit = {
            is_owned_by = prev.owner
        }
        prev = {
            change_variable = {
                which = friendlyNeighbours
                value = 1
            }
        }
    }
    set_variable = {
        which = unfriendlyNeighbours
        value = 0
    }
    every_neighbor_system = {
        limit = {
            NOT = {
                is_owned_by = prev.owner
            }
            OR = {
                is_owned_by = root.FROM
                is_owned_by = root
            }
        }
        prev = {
            change_variable = {
                which = unfriendlyNeighbours
                value = 1
            }
        }
    }
    random_system = {
        limit = {
            OR = {
                AND = {
                    is_owned_by = event_target:romulan_star_empire
                    any_neighbor_system = {
                        is_owned_by = root
                    }
                }
                AND = {
                    is_owned_by = root
                    any_neighbor_system = {
                        is_owned_by = event_target:romulan_star_empire
                    }
                }
            }
            check_variable = {
                which = unfriendlyNeighbours
                value > 2
            }
            NOT = {
                any_system_planet = {
                    OR = {
                        is_capital = yes
                        is_homeworld = yes
                        root = {
                            any_owned_pop_species = {
                                OR = {
                                    has_citizenship_type = {
                                        country = Root
                                        type = citizenship_full
                                    }
                                    has_citizenship_type = {
                                        country = Root
                                        type = citizenship_full_machine
                                    }
                                    has_citizenship_type = {
                                        country = Root
                                        type = citizenship_organic_trophy
                                    }
                                }
                                AND = {
                                    exists = home_planet
                                    home_planet = {
                                        is_same_value = prevprevprev
                                    }
                                }
                            }
                        }
                        root.FROM = {
                            any_owned_pop_species = {
                                OR = {
                                    has_citizenship_type = {
                                        country = root.FROM
                                        type = citizenship_full
                                    }
                                    has_citizenship_type = {
                                        country = root.FROM
                                        type = citizenship_full_machine
                                    }
                                    has_citizenship_type = {
                                        country = root.FROM
                                        type = citizenship_organic_trophy
                                    }
                                }
                                AND = {
                                    exists = home_planet
                                    home_planet = {
                                        is_same_value = prevprevprev
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        set_star_flag = tng_neutralFrom:@This.Owner
        if = {
            limit = {
                exists = starbase
            }
            starbase = {
                set_owner = event_target:tng_neutralZoneCountry
            }
        }
        else = {
            create_starbase = {
                size = starbase_outpost
                owner = event_target:tng_neutralZoneCountry
            }
        }
        every_system_planet = {
            limit = {
                has_owner = yes
            }
            set_owner = event_target:tng_neutralZoneCountry
        }
    }
    every_system = {
        set_variable = {
            which = friendlyNeighbours
            value = 0
        }
        set_variable = {
            which = unfriendlyNeighbours
            value = 0
        }
    }
}
```

### Flags set

`tng_neutralFrom:@This.Owner`

## Option 4 of 5: Refresh list.

Button text key: `STH_klingon_mechanics.1020.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.190](https://www.stnewhorizons.org/ai/events/theFederation.190.md)

### Triggers events

- [Re-negotiate a Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.190.md) (`theFederation.190`)

## Option 5 of 5: Back.

Button text key: `theFederation.171.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.90](https://www.stnewhorizons.org/ai/events/theFederation.90.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)

## Triggered By (3)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 10 "Re-Negotiate a Neutral Zone."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 9 "Re-Negotiate a Neutral Zone."
- [Re-negotiate a Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.190.md) (`theFederation.190`) - via option 4 "Refresh list."

## Triggers (2)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 5
- [Re-negotiate a Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.190.md) (`theFederation.190`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Re-negotiate a Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.190.md) (`theFederation.190`) <- **this event**

## Flags set by this event

`neutralFrom:@This.Owner`, `tng_neutralFrom:@This.Owner`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
