# STH_performance.408

- **Type:** Event
- **ID:** `STH_performance.408`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.408](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.408)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_perf_pop_status_refresh_cooldown"* is set
- **Any one of:**
  - Country flag *"sth_pop_status_dirty"* is set
  - **For any owned planet where:**
    - Is a colony
    - **The planet:**
      - Set variable *"sth_planet_pop_status_dirty"* = \[object Object\]
  - **For any owned planet where:**
    - Is a colony
    - **The planet:**
      - Has Carrier Flag: Sth Planet Pop Status Watch
  - **All of:**
    - **Not:** Country flag *"sth_perf_pop_status_verify_cooldown"* is set
    - **For any owned planet where:**
      - Is a colony
      - **Any Owned Pop Group:**
        - **Any one of:**
          - **Not:** Has Pop Group Flag: Pop Group Specialist Checked
          - **Not:** Has Pop Group Flag: Pop Group Worker Checked
          - **Not:** Has Pop Group Flag: Pop Group Drone Checked
          - **Not:** Has Pop Group Flag: Pop Group Ruler Checked
          - **Not:** Has Pop Group Flag: Pop Group Can Vote Checked
          - Is being purged
          - Is being assimilated

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
OR = {
    has_country_flag = sth_pop_status_dirty
    any_owned_planet = {
        is_colony = yes
        planet = {
            check_variable = {
                which = sth_planet_pop_status_dirty
                value > 0
            }
        }
    }
    any_owned_planet = {
        is_colony = yes
        planet = {
            has_carrier_flag = sth_planet_pop_status_watch
        }
    }
    AND = {
        NOT = {
            has_country_flag = sth_perf_pop_status_verify_cooldown
        }
        any_owned_planet = {
            is_colony = yes
            any_owned_pop_group = {
                OR = {
                    NOT = {
                        has_pop_group_flag = pop_group_specialist_checked
                    }
                    NOT = {
                        has_pop_group_flag = pop_group_worker_checked
                    }
                    NOT = {
                        has_pop_group_flag = pop_group_drone_checked
                    }
                    NOT = {
                        has_pop_group_flag = pop_group_ruler_checked
                    }
                    NOT = {
                        has_pop_group_flag = pop_group_can_vote_checked
                    }
                    is_being_purged = yes
                    is_being_assimilated = yes
                }
            }
        }
    }
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_perf_pop_status_refresh_cooldown"* (60 days)
- **If the following is true:**
  - Country flag *"sth_pop_status_dirty"* is set
- **Then do:**
  - **For every owned planet:**
    - **Where:**
      - Is a colony
    - **If the following is true:**
      - **The planet:**
        - Set variable *"sth_planet_pop_status_dirty"* = \[object Object\]
    - **Then do:**
      - **The planet:**
        - Clear Variable: Sth Planet Pop Status Dirty
    - **Every Owned Pop Group:**
      - Sth Refresh Pop Group Status Cache: **yes**
    - **If the following is true:**
      - **Any Owned Pop Group:**
        - Is being purged OR Is being assimilated
    - **Then do:**
      - **If the following is true:**
        - **None of the following:**
          - **The planet:**
            - Has Carrier Flag: Sth Planet Pop Status Watch
      - **Then do:**
        - **The planet:**
          - Set Carrier Flag: Sth Planet Pop Status Watch
    - **Otherwise:**
      - **If the following is true:**
        - **The planet:**
          - Has Carrier Flag: Sth Planet Pop Status Watch
      - **Then do:**
        - **The planet:**
          - Remove Carrier Flag: Sth Planet Pop Status Watch
  - Remove country flag *"sth_pop_status_dirty"*
  - Set country flag *"sth_perf_pop_status_verify_cooldown"* (720 days)
- **Otherwise:**
  - **If the following is true:**
    - **For any owned planet where:**
      - Is a colony
      - **Any one of:**
        - **The planet:**
          - Set variable *"sth_planet_pop_status_dirty"* = \[object Object\]
        - **The planet:**
          - Has Carrier Flag: Sth Planet Pop Status Watch
  - **Then do:**
    - **For every owned planet:**
      - **Where:**
        - Is a colony
        - **Any one of:**
          - **The planet:**
            - Set variable *"sth_planet_pop_status_dirty"* = \[object Object\]
          - **The planet:**
            - Has Carrier Flag: Sth Planet Pop Status Watch
      - **If the following is true:**
        - **The planet:**
          - Set variable *"sth_planet_pop_status_dirty"* = \[object Object\]
      - **Then do:**
        - **The planet:**
          - Clear Variable: Sth Planet Pop Status Dirty
      - **Every Owned Pop Group:**
        - **Where:**
          - **Any one of:**
            - **Not:** Has Pop Group Flag: Pop Group Specialist Checked
            - **Not:** Has Pop Group Flag: Pop Group Worker Checked
            - **Not:** Has Pop Group Flag: Pop Group Drone Checked
            - **Not:** Has Pop Group Flag: Pop Group Ruler Checked
            - **Not:** Has Pop Group Flag: Pop Group Can Vote Checked
            - Is being purged
            - Is being assimilated
        - **If the following is true:**
          - **Any one of:**
            - **Not:** Has Pop Group Flag: Pop Group Specialist Checked
            - **Not:** Has Pop Group Flag: Pop Group Worker Checked
            - **Not:** Has Pop Group Flag: Pop Group Drone Checked
            - **Not:** Has Pop Group Flag: Pop Group Ruler Checked
            - **Not:** Has Pop Group Flag: Pop Group Can Vote Checked
        - **Then do:**
          - Sth Refresh Pop Group Status Cache: **yes**
        - **Otherwise:**
          - Sth Refresh Pop Group Lifecycle Status Cache: **yes**
      - **If the following is true:**
        - **Any Owned Pop Group:**
          - Is being purged OR Is being assimilated
      - **Then do:**
        - **If the following is true:**
          - **None of the following:**
            - **The planet:**
              - Has Carrier Flag: Sth Planet Pop Status Watch
        - **Then do:**
          - **The planet:**
            - Set Carrier Flag: Sth Planet Pop Status Watch
      - **Otherwise:**
        - **If the following is true:**
          - **The planet:**
            - Has Carrier Flag: Sth Planet Pop Status Watch
        - **Then do:**
          - **The planet:**
            - Remove Carrier Flag: Sth Planet Pop Status Watch
  - **Otherwise:**
    - Set country flag *"sth_perf_pop_status_verify_cooldown"* (720 days)
    - **For every owned planet:**
      - **Where:**
        - Is a colony
        - **Any Owned Pop Group:**
          - **Any one of:**
            - **Not:** Has Pop Group Flag: Pop Group Specialist Checked
            - **Not:** Has Pop Group Flag: Pop Group Worker Checked
            - **Not:** Has Pop Group Flag: Pop Group Drone Checked
            - **Not:** Has Pop Group Flag: Pop Group Ruler Checked
            - **Not:** Has Pop Group Flag: Pop Group Can Vote Checked
            - Is being purged
            - Is being assimilated
      - **Every Owned Pop Group:**
        - **Where:**
          - **Any one of:**
            - **Not:** Has Pop Group Flag: Pop Group Specialist Checked
            - **Not:** Has Pop Group Flag: Pop Group Worker Checked
            - **Not:** Has Pop Group Flag: Pop Group Drone Checked
            - **Not:** Has Pop Group Flag: Pop Group Ruler Checked
            - **Not:** Has Pop Group Flag: Pop Group Can Vote Checked
            - Is being purged
            - Is being assimilated
        - **If the following is true:**
          - **Any one of:**
            - **Not:** Has Pop Group Flag: Pop Group Specialist Checked
            - **Not:** Has Pop Group Flag: Pop Group Worker Checked
            - **Not:** Has Pop Group Flag: Pop Group Drone Checked
            - **Not:** Has Pop Group Flag: Pop Group Ruler Checked
            - **Not:** Has Pop Group Flag: Pop Group Can Vote Checked
        - **Then do:**
          - Sth Refresh Pop Group Status Cache: **yes**
        - **Otherwise:**
          - Sth Refresh Pop Group Lifecycle Status Cache: **yes**
      - **If the following is true:**
        - **Any Owned Pop Group:**
          - Is being purged OR Is being assimilated
      - **Then do:**
        - **If the following is true:**
          - **None of the following:**
            - **The planet:**
              - Has Carrier Flag: Sth Planet Pop Status Watch
        - **Then do:**
          - **The planet:**
            - Set Carrier Flag: Sth Planet Pop Status Watch
      - **Otherwise:**
        - **If the following is true:**
          - **The planet:**
            - Has Carrier Flag: Sth Planet Pop Status Watch
        - **Then do:**
          - **The planet:**
            - Remove Carrier Flag: Sth Planet Pop Status Watch

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
if = {
    limit = {
        has_country_flag = sth_pop_status_dirty
    }
    every_owned_planet = {
        limit = {
            is_colony = yes
        }
        if = {
            limit = {
                planet = {
                    check_variable = {
                        which = sth_planet_pop_status_dirty
                        value > 0
                    }
                }
            }
            planet = {
                clear_variable = sth_planet_pop_status_dirty
            }
        }
        every_owned_pop_group = {
            sth_refresh_pop_group_status_cache = yes
        }
        if = {
            limit = {
                any_owned_pop_group = {
                    OR = {
                        is_being_purged = yes
                        is_being_assimilated = yes
                    }
                }
            }
            if = {
                limit = {
                    NOT = {
                        planet = {
                            has_carrier_flag = sth_planet_pop_status_watch
                        }
                    }
                }
                planet = {
                    set_carrier_flag = sth_planet_pop_status_watch
                }
            }
        }
        else = {
            if = {
                limit = {
                    planet = {
                        has_carrier_flag = sth_planet_pop_status_watch
                    }
                }
                planet = {
                    remove_carrier_flag = sth_planet_pop_status_watch
                }
            }
        }
    }
    remove_country_flag = sth_pop_status_dirty
    set_timed_country_flag = {
        flag = sth_perf_pop_status_verify_cooldown
        days = 720
    }
}
else = {
    if = {
        limit = {
            any_owned_planet = {
                is_colony = yes
                OR = {
                    planet = {
                        check_variable = {
                            which = sth_planet_pop_status_dirty
                            value > 0
                        }
                    }
                    planet = {
                        has_carrier_flag = sth_planet_pop_status_watch
                    }
                }
            }
        }
        every_owned_planet = {
            limit = {
                is_colony = yes
                OR = {
                    planet = {
                        check_variable = {
                            which = sth_planet_pop_status_dirty
                            value > 0
                        }
                    }
                    planet = {
                        has_carrier_flag = sth_planet_pop_status_watch
                    }
                }
            }
            if = {
                limit = {
                    planet = {
                        check_variable = {
                            which = sth_planet_pop_status_dirty
                            value > 0
                        }
                    }
                }
                planet = {
                    clear_variable = sth_planet_pop_status_dirty
                }
            }
            every_owned_pop_group = {
                limit = {
                    OR = {
                        NOT = {
                            has_pop_group_flag = pop_group_specialist_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_worker_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_drone_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_ruler_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_can_vote_checked
                        }
                        is_being_purged = yes
                        is_being_assimilated = yes
                    }
                }
                if = {
                    limit = {
                        OR = {
                            NOT = {
                                has_pop_group_flag = pop_group_specialist_checked
                            }
                            NOT = {
                                has_pop_group_flag = pop_group_worker_checked
                            }
                            NOT = {
                                has_pop_group_flag = pop_group_drone_checked
                            }
                            NOT = {
                                has_pop_group_flag = pop_group_ruler_checked
                            }
                            NOT = {
                                has_pop_group_flag = pop_group_can_vote_checked
                            }
                        }
                    }
                    sth_refresh_pop_group_status_cache = yes
                }
                else = {
                    sth_refresh_pop_group_lifecycle_status_cache = yes
                }
            }
            if = {
                limit = {
                    any_owned_pop_group = {
                        OR = {
                            is_being_purged = yes
                            is_being_assimilated = yes
                        }
                    }
                }
                if = {
                    limit = {
                        NOT = {
                            planet = {
                                has_carrier_flag = sth_planet_pop_status_watch
                            }
                        }
                    }
                    planet = {
                        set_carrier_flag = sth_planet_pop_status_watch
                    }
                }
            }
            else = {
                if = {
                    limit = {
                        planet = {
                            has_carrier_flag = sth_planet_pop_status_watch
                        }
                    }
                    planet = {
                        remove_carrier_flag = sth_planet_pop_status_watch
                    }
                }
            }
        }
    }
    else = {
        set_timed_country_flag = {
            flag = sth_perf_pop_status_verify_cooldown
            days = 720
        }
        every_owned_planet = {
            limit = {
                is_colony = yes
                any_owned_pop_group = {
                    OR = {
                        NOT = {
                            has_pop_group_flag = pop_group_specialist_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_worker_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_drone_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_ruler_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_can_vote_checked
                        }
                        is_being_purged = yes
                        is_being_assimilated = yes
                    }
                }
            }
            every_owned_pop_group = {
                limit = {
                    OR = {
                        NOT = {
                            has_pop_group_flag = pop_group_specialist_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_worker_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_drone_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_ruler_checked
                        }
                        NOT = {
                            has_pop_group_flag = pop_group_can_vote_checked
                        }
                        is_being_purged = yes
                        is_being_assimilated = yes
                    }
                }
                if = {
                    limit = {
                        OR = {
                            NOT = {
                                has_pop_group_flag = pop_group_specialist_checked
                            }
                            NOT = {
                                has_pop_group_flag = pop_group_worker_checked
                            }
                            NOT = {
                                has_pop_group_flag = pop_group_drone_checked
                            }
                            NOT = {
                                has_pop_group_flag = pop_group_ruler_checked
                            }
                            NOT = {
                                has_pop_group_flag = pop_group_can_vote_checked
                            }
                        }
                    }
                    sth_refresh_pop_group_status_cache = yes
                }
                else = {
                    sth_refresh_pop_group_lifecycle_status_cache = yes
                }
            }
            if = {
                limit = {
                    any_owned_pop_group = {
                        OR = {
                            is_being_purged = yes
                            is_being_assimilated = yes
                        }
                    }
                }
                if = {
                    limit = {
                        NOT = {
                            planet = {
                                has_carrier_flag = sth_planet_pop_status_watch
                            }
                        }
                    }
                    planet = {
                        set_carrier_flag = sth_planet_pop_status_watch
                    }
                }
            }
            else = {
                if = {
                    limit = {
                        planet = {
                            has_carrier_flag = sth_planet_pop_status_watch
                        }
                    }
                    planet = {
                        remove_carrier_flag = sth_planet_pop_status_watch
                    }
                }
            }
        }
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_perf_pop_status_refresh_cooldown`, `sth_perf_pop_status_verify_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
