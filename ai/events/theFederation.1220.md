# Fund Building Development

- **Type:** Event
- **ID:** `theFederation.1220`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1220](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1220)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Fund Building Development (text key `theFederation.1220.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description

The Federation is prepared to invest in the development of \[member_world_capital.GetName\], providing the funding to build a number of facilities.

Select the area in which you would like to see development to take place.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "selected member world":**
  - **The capital planet:**
    - Remember this as target *"member_world_capital"*

## Options (11)

1. Build Power Building.
2. Build Farm Building.
3. Build Factory Building.
4. Build Dilithium Building.
5. Build a new Hospital.
6. Build a new Mine.
7. Build a Military Building.
8. Build a Naval Building.
9. Build a Police Building.
10. Build an Entertainment Building.
11. Back.

## Option 1 of 11: Build Power Building.

Button text key: `theFederation.1220.a`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    num_buildings = {
        type = building_power_plant_1
        value <= 3
    }
    num_buildings = {
        type = building_power_plant_2
        value <= 3
    }
    num_buildings = {
        type = building_power_plant_3
        value <= 3
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -350
- **Target "selected member world.capital scope":**
  - Build: **Fusion Reactors**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 2 of 11: Build Farm Building.

Button text key: `theFederation.1220.b`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
- Has Minerals: Amount: more than 349
- Has Unity: Amount: more than 99

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    num_buildings = {
        type = building_hydroponics_farm_1
        value <= 3
    }
    num_buildings = {
        type = building_hydroponics_farm_2
        value <= 3
    }
    num_buildings = {
        type = building_hydroponics_farm_3
        value <= 3
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -350
- **Target "selected member world.capital scope":**
  - Build: **Large-Scale Hydroponic Fields**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 3 of 11: Build Factory Building.

Button text key: `theFederation.1220.g`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
- Has Minerals: Amount: more than 349
- Has Unity: Amount: more than 99

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    num_buildings = {
        type = building_factory_1
        value <= 3
    }
    num_buildings = {
        type = building_factory_2
        value <= 3
    }
    num_buildings = {
        type = building_factory_3
        value <= 3
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -350
- **Target "selected member world.capital scope":**
  - Build: **Civilian Industrial Centre**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 4 of 11: Build Dilithium Building.

Button text key: `theFederation.1220.c`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Buildings: \[object Object\],\[object Object\]
- Has Minerals: Amount: more than 149
- Has Unity: Amount: more than 99

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    num_buildings = {
        type = building_dilithium_mine_1
        value = 0
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Has deposit **Dilithium Caverns**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -250
- **Target "selected member world.capital scope":**
  - Build: **Dilithium Mine**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 5 of 11: Build a new Hospital.

Button text key: `theFederation.1220.d`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - **All of:**
    - Buildings: \[object Object\],\[object Object\]
    - Buildings: \[object Object\],\[object Object\]
    - Buildings: \[object Object\],\[object Object\]
- Has Minerals: Amount: more than 249
- Has Unity: Amount: more than 99

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    AND = {
        num_buildings = {
            type = building_frontier_clinic_1
            value = 0
        }
        num_buildings = {
            type = building_frontier_clinic_2
            value = 0
        }
        num_buildings = {
            type = building_frontier_clinic_3
            value = 0
        }
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -250
- **Target "selected member world.capital scope":**
  - Build: **Frontier Hospital**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 6 of 11: Build a new Mine.

Button text key: `theFederation.1220.e`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
- Has Minerals: Amount: more than 249
- Has Unity: Amount: more than 99

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    num_buildings = {
        type = building_mining_network_1
        value <= 3
    }
    num_buildings = {
        type = building_mining_network_2
        value <= 3
    }
    num_buildings = {
        type = building_mining_network_3
        value <= 3
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -350
- **Target "selected member world.capital scope":**
  - Build: **Mining Network**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 7 of 11: Build a Military Building.

Button text key: `theFederation.1220.f`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
- Has Minerals: Amount: more than 249
- Has Unity: Amount: more than 99

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    num_buildings = {
        type = building_military_camp_1
        value <= 3
    }
    num_buildings = {
        type = building_military_camp_2
        value <= 3
    }
    num_buildings = {
        type = building_military_camp_3
        value <= 3
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -250
- **Target "selected member world.capital scope":**
  - Build: **Local Garrison**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 8 of 11: Build a Naval Building.

Button text key: `theFederation.1220.h`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Buildings: \[object Object\],\[object Object\]
- Has Minerals: Amount: more than 249
- Has Unity: Amount: more than 99

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    num_buildings = {
        type = building_naval_depot_1
        value = 0
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Has deposit **Strategic Location**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -250
- **Target "selected member world.capital scope":**
  - Build: **Naval Supply Depot**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 9 of 11: Build a Police Building.

Button text key: `theFederation.1220.i`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
- Has Minerals: Amount: more than 249
- Has Unity: Amount: more than 99

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    num_buildings = {
        type = building_police_1
        value <= 1
    }
    num_buildings = {
        type = building_police_2
        value <= 1
    }
    num_buildings = {
        type = building_police_3
        value <= 1
    }
    num_buildings = {
        type = building_police_4
        value <= 1
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -250
- **Target "selected member world.capital scope":**
  - Build: **Policing System**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 10 of 11: Build an Entertainment Building.

Button text key: `theFederation.1220.j`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
  - Buildings: \[object Object\],\[object Object\]
- Has Minerals: Amount: more than 249
- Has Unity: Amount: more than 99

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
event_target:selected_member_world.capital_scope = {
    num_buildings = {
        type = building_holodeck_1
        value <= 1
    }
    num_buildings = {
        type = building_holodeck_2
        value <= 1
    }
    num_buildings = {
        type = building_holodeck_3
        value <= 1
    }
    num_buildings = {
        type = building_holodeck_4
        value <= 1
    }
}
```

### Shows if

The option is only shown if:

- **Target "selected member world.capital scope":**
  - Free Building Slots: at least 1

### Effects

- Gain Unity -100, Minerals -150
- **Target "selected member world.capital scope":**
  - Build: **Entertainment Centre**
- Set country flag *"federation_fund_building_cooldown"* (360 days)

### Flags set

`federation_fund_building_cooldown`

## Option 11 of 11: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)
- **For every country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Triggered By (1)

Events that fire this event:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 9 "Fund Buildings."

## Triggers (1)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 11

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Fund Building Development](https://www.stnewhorizons.org/ai/events/theFederation.1220.md) (`theFederation.1220`) <- **this event**

## Flags set by this event

`federation_fund_building_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
