# STH_fix.224

- **Type:** Event
- **ID:** `STH_fix.224`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.224](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.224)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Galaxy Planet:**
  - **Where:**
    - Is a colony
    - Is Under Colonization: **no**
    - The owner exists
    - **The owner:**
      - Is an Assimilator empire
      - Is Undine Empire: **no**
      - Is not a Machine Empire
      - Is AI-controlled
  - **If the following is true:**
    - Districts: \[object Object\],\[object Object\]
  - **Then do:**
    - **Add District And Planet Size If Needed Effect Amount:**
      - `amount = 1`
      - District: Production Node
    - **Add Zone:**
      - District: Production Node
      - Zone: Mineral Extraction
      - +0 Zone Slot
      - Replace: **yes**
  - **If the following is true:**
    - Districts: \[object Object\],\[object Object\]
  - **Then do:**
    - **Add District And Planet Size If Needed Effect Amount:**
      - `amount = 1`
      - District: Analysis District
    - **Add Zone:**
      - District: Analysis District
      - Zone: Agricultural Focus
      - +0 Zone Slot
      - Replace: **yes**
  - **If the following is true:**
    - Districts: \[object Object\],\[object Object\]
  - **Then do:**
    - **Add District And Planet Size If Needed Effect Amount:**
      - `amount = 1`
      - District: Energy Node
    - **Add Zone:**
      - District: Energy Node
      - Zone: Energy Generation
      - +0 Zone Slot
      - Replace: **yes**
- **Every Galaxy Planet:**
  - **Where:**
    - Is a colony
    - Is Under Colonization: **no**
    - The owner exists
    - **The owner:**
      - Is not an Assimilator
      - Is Undine Empire: **no**
      - Is not a Machine Empire
      - Is AI-controlled
  - **If the following is true:**
    - Districts: \[object Object\],\[object Object\]
    - **The owner:**
      - Uses Regular Mining District: **yes**
    - Is Hostile Underground Planet: **no**
    - Has Standard Industrial District: **yes**
  - **Then do:**
    - **Add District And Planet Size If Needed Effect Amount:**
      - `amount = 1`
      - District: Industrial District
    - **Add Zone:**
      - District: Industrial District
      - Zone: Mineral Extraction
      - +0 Zone Slot
      - Replace: **yes**
  - **If the following is true:**
    - Districts: \[object Object\],\[object Object\]
    - **The owner:**
      - Uses Regular Farm District: **yes**
    - Is M Class: OR Planet class is **Class-M-C (Crystalline)**
    - Has Standard Farm District: **yes**
  - **Then do:**
    - **Add District And Planet Size If Needed Effect Amount:**
      - `amount = 1`
      - District: Agricultural District
    - **Add Zone:**
      - District: Agricultural District
      - Zone: Agricultural Focus
      - +0 Zone Slot
      - Replace: **yes**
  - **If the following is true:**
    - Districts: \[object Object\],\[object Object\]
    - **The owner:**
      - Does not have a drone authority
    - Is Hostile Underground Planet: **no**
    - Has Standard Commercial District: **yes**
  - **Then do:**
    - **Add District And Planet Size If Needed Effect Amount:**
      - `amount = 1`
      - District: Commercial District
    - **Add Zone:**
      - District: Commercial District
      - Zone: Energy Generation
      - +0 Zone Slot
      - Replace: **yes**

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
every_galaxy_planet = {
    limit = {
        is_colony = yes
        is_under_colonization = no
        exists = owner
        owner = {
            is_assimilator = yes
            is_undine_empire = no
            is_machine_empire = no
            is_ai = yes
        }
    }
    if = {
        limit = {
            num_districts = {
                type = district_mining_uncapped
                value < 1
            }
        }
        add_district_and_planet_size_if_needed_effect_amount = {
            amount = 1
            district = district_mining_uncapped
        }
        add_zone = {
            district = district_mining_uncapped
            zone = zone_minerals
            zone_slot = 0
            replace = yes
        }
    }
    if = {
        limit = {
            num_districts = {
                type = district_farming_nanites
                value < 1
            }
        }
        add_district_and_planet_size_if_needed_effect_amount = {
            amount = 1
            district = district_farming_nanites
        }
        add_zone = {
            district = district_farming_nanites
            zone = zone_food
            zone_slot = 0
            replace = yes
        }
    }
    if = {
        limit = {
            num_districts = {
                type = district_energy_node
                value < 1
            }
        }
        add_district_and_planet_size_if_needed_effect_amount = {
            amount = 1
            district = district_energy_node
        }
        add_zone = {
            district = district_energy_node
            zone = zone_energy
            zone_slot = 0
            replace = yes
        }
    }
}
every_galaxy_planet = {
    limit = {
        is_colony = yes
        is_under_colonization = no
        exists = owner
        owner = {
            is_assimilator = no
            is_undine_empire = no
            is_machine_empire = no
            is_ai = yes
        }
    }
    if = {
        limit = {
            num_districts = {
                type = district_mining
                value < 1
            }
            owner = {
                uses_regular_mining_district = yes
            }
            is_hostile_underground_planet = no
            has_standard_industrial_district = yes
        }
        add_district_and_planet_size_if_needed_effect_amount = {
            amount = 1
            district = district_mining
        }
        add_zone = {
            district = district_mining
            zone = zone_minerals
            zone_slot = 0
            replace = yes
        }
    }
    if = {
        limit = {
            num_districts = {
                type = district_farming
                value < 1
            }
            owner = {
                uses_regular_farm_district = yes
            }
            OR = {
                is_m_class = yes
                is_planet_class = pc_gemworld
            }
            has_standard_farm_district = yes
        }
        add_district_and_planet_size_if_needed_effect_amount = {
            amount = 1
            district = district_farming
        }
        add_zone = {
            district = district_farming
            zone = zone_food
            zone_slot = 0
            replace = yes
        }
    }
    if = {
        limit = {
            num_districts = {
                type = district_generator
                value < 1
            }
            owner = {
                has_any_drone_authority = no
            }
            is_hostile_underground_planet = no
            has_standard_commercial_district = yes
        }
        add_district_and_planet_size_if_needed_effect_amount = {
            amount = 1
            district = district_generator
        }
        add_zone = {
            district = district_generator
            zone = zone_energy
            zone_slot = 0
            replace = yes
        }
    }
}
```

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
