# Seek Tactical Support

- **Type:** Event
- **ID:** `theFederation.1207`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1207](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1207)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Seek Tactical Support (text key `theFederation.1207.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description

These are concerning times for all. Our team of strategic problem solvers has a steadfast moral compass and unwavering dedication to creating a safer galaxy. We took great risks to closely monitor situations rising across the galaxy and we believe we can offer the Federation sound tactical advice on the following threats.

## Options (9)

1. The Borg.
2. The Borg.
3. The Undine.
4. The Undine.
5. The races of the Milky Way.
6. The races of the Milky Way.
7. The Andromedians.
8. The Andromedians.
9. Back.

## Option 1 of 9: The Borg.

Button text key: `theFederation.1207.borg`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Tactics Vs Borg**
- **For any country where:**
  - Country type is **Borg Collective**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Tactics Vs Borg"** for -1 days

## Option 2 of 9: The Borg.

Button text key: `theFederation.1207.borg`

### Shows if

The option is only shown if:

- Has active modifier **Tactics Vs Borg**
- **For any country where:**
  - Country type is **Borg Collective**
  - Has communications with The root scope

## Option 3 of 9: The Undine.

Button text key: `theFederation.1207.undine`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Tactics Vs Undine**
- **For any country where:**
  - Country type is **Sth Undine**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Tactics Vs Undine"** for -1 days

## Option 4 of 9: The Undine.

Button text key: `theFederation.1207.undine`

### Shows if

The option is only shown if:

- Has active modifier **Tactics Vs Undine**
- **For any country where:**
  - Country type is **Sth Undine**
  - Has communications with The root scope

## Option 5 of 9: The races of the Milky Way.

Button text key: `theFederation.1207.default`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Tactics Vs Undine**
- **For any country where:**
  - Country type is **Fail text**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Tactics Vs Common"** for -1 days

## Option 6 of 9: The races of the Milky Way.

Button text key: `theFederation.1207.default`

### Shows if

The option is only shown if:

- Has active modifier **Tactics Vs Common**
- **For any country where:**
  - Country type is **Fail text**
  - Has communications with The root scope

## Option 7 of 9: The Andromedians.

Button text key: `theFederation.1207.androm`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Not:** Has active modifier **Mercenary Tactics: Extradimensionals**
- **For any country where:**
  - Country type is **Extradimensional**
  - Has communications with The root scope

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Mercenary Tactics: Extradimensionals"** for -1 days

## Option 8 of 9: The Andromedians.

Button text key: `theFederation.1207.androm`

### Shows if

The option is only shown if:

- Has active modifier **Mercenary Tactics: Extradimensionals**
- **For any country where:**
  - Country type is **Extradimensional**
  - Has communications with The root scope

## Option 9 of 9: Back.

Button text key: `theFederation.170.f`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*

## Triggered By (1)

Events that fire this event:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 4 "Tactical Advice."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [Seek Tactical Support](https://www.stnewhorizons.org/ai/events/theFederation.1207.md) (`theFederation.1207`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
