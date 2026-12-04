# STH_onaction.700

- **Type:** Event
- **ID:** `STH_onaction.700`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.700](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.700)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 1
- FROM exists
- Country flag *"the_dominion"* is set OR Is Borg Empire:
- **Any one of:**
  - **All of:**
    - Has Active Tradition: Coordinated Drone Interlink
    - **FROM:**
      - Has trait **Assimilated**
  - **FROM:**
    - **The species:**
      - Species class is **Morphogenic**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has Active Tradition: Coordinated Drone Interlink
  - **FROM:**
    - Has trait **Assimilated**
- **Then do:**
  - **For every owned leader:**
    - **Where:**
      - **None of these:**
        - Is the same as FROM
        - Leader flag *"xp_sharing_cap"* is set
      - Has trait **Assimilated**
    - +100 Add Experience
    - Set variable *"shared_xp_received"* = 100
    - **If the following is true:**
      - Set variable *"shared_xp_received"* = \[object Object\]
    - **Then do:**
      - **Set Timed Leader Flag:**
        - Flag: Xp Sharing Cap
        - `days = 360`
      - Set variable *"shared_xp_received"* = 0
- **If the following is true:**
  - **FROM:**
    - **The species:**
      - Species class is **Morphogenic**
- **Then do:**
  - **For every owned leader:**
    - **Where:**
      - **None of these:**
        - Is the ruler
        - Is the same as FROM
        - Leader flag *"xp_sharing_cap"* is set
      - **The species:**
        - Species class is **Morphogenic**
    - +100 Add Experience
    - Set variable *"shared_xp_received"* = 100
    - **If the following is true:**
      - Set variable *"shared_xp_received"* = \[object Object\]
    - **Then do:**
      - **Set Timed Leader Flag:**
        - Flag: Xp Sharing Cap
        - `days = 360`
      - Set variable *"shared_xp_received"* = 0

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
if = {
    limit = {
        has_active_tradition = tr_perfection_3
        FROM = {
            has_trait = leader_trait_assimilated
        }
    }
    every_owned_leader = {
        limit = {
            NOR = {
                is_same_value = FROM
                has_leader_flag = xp_sharing_cap
            }
            has_trait = leader_trait_assimilated
        }
        add_experience = 100
        change_variable = {
            which = shared_xp_received
            value = 100
        }
        if = {
            limit = {
                check_variable = {
                    which = shared_xp_received
                    value >= 1000
                }
            }
            set_timed_leader_flag = {
                flag = xp_sharing_cap
                days = 360
            }
            set_variable = {
                which = shared_xp_received
                value = 0
            }
        }
    }
}
if = {
    limit = {
        FROM = {
            species = {
                is_species_class = DOM
            }
        }
    }
    every_owned_leader = {
        limit = {
            NOR = {
                is_ruler = yes
                is_same_value = FROM
                has_leader_flag = xp_sharing_cap
            }
            species = {
                is_species_class = DOM
            }
        }
        add_experience = 100
        change_variable = {
            which = shared_xp_received
            value = 100
        }
        if = {
            limit = {
                check_variable = {
                    which = shared_xp_received
                    value >= 1000
                }
            }
            set_timed_leader_flag = {
                flag = xp_sharing_cap
                days = 360
            }
            set_variable = {
                which = shared_xp_received
                value = 0
            }
        }
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_level_up`

## Flags set by this event

`xp_sharing_cap`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
