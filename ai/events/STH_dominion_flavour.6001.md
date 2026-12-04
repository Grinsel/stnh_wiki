# A tribute to the Founders

- **Type:** Event
- **ID:** `STH_dominion_flavour.6001`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6001](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** A tribute to the Founders (text key `STH_dominion_flavour.6001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Our membership within the mighty Dominion family comes at a price, as loyal servants of the Founders we are required to pay homage to their might and present them with an offering of thanks for their protection and the peace that comes with being part of the mighy Dominion.

There are a number of items that we could please them and keep the Jem'Hadar from our planets.

## Trigger Conditions

The event can only fire if:

- Is Dominion Member: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - Is Capital System: **no**
  - Remember this as target *"tribute_system"*
  - Set star flag *"tribute_system"* (30 days)

## Options (6)

1. AI choice.
2. Present Energy to run their worlds.
3. Gift a sum of materials from our stockpiles.
4. Build them a fleet of warships.
5. Offer \[tribute_system.GetName\].
6. They shall have nothing from us.

## Option 1 of 6: AI choice.

Button text key: `STH_dominion_flavour.6001.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Trigger event [STH_dominion_flavour.6005](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md) after 3 days (random delay up to 10 days)

### Triggers events

- [`STH_dominion_flavour.6005`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md)

## Option 2 of 6: Present Energy to run their worlds.

Button text key: `STH_dominion_flavour.6001.b`

**Tooltip:** *The Dominion will receive 5000 energy credits from our reserves.* (key `STH_dominion_flavour.6001.b.tooltip`)

### Shows if

The option is only shown if:

- Is player-controlled
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 3000

### Effects

- Massive Fixed Energy Cost: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
  - Remember this as target *"dom_owner_target"*
  - Set country flag *"dominion_member_tribute_energy"* (30 days)
  - Huge Fixed Energy Reward: **yes**
- **Add Trust:**
  - `amount = 30`
  - Who: Event Target:Dom Owner Target

### Triggers events

- [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`)

### Flags set

`dominion_member_tribute_energy`

## Option 3 of 6: Gift a sum of materials from our stockpiles.

Button text key: `STH_dominion_flavour.6001.c`

**Tooltip:** *The Dominion will receive 5000 minerals, 5000 alloys and 5000 food from our resources.* (key `STH_dominion_flavour.6001.c.tooltip`)

### Shows if

The option is only shown if:

- Is player-controlled
- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: at least 5000
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: at least 5000
- **Resource Stockpile Compare:**
  - Resource: Food
  - Value: at least 5000

### Effects

- Gain Minerals -5000, Alloys -5000, Food -5000
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
  - Remember this as target *"dom_owner_target"*
  - Set country flag *"dominion_member_tribute_resources"* (30 days)
  - Gain Minerals +5000, Alloys +5000, Food +5000
- **Add Trust:**
  - `amount = 30`
  - Who: Event Target:Dom Owner Target

### Triggers events

- [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`)

### Flags set

`dominion_member_tribute_resources`

## Option 4 of 6: Build them a fleet of warships.

Button text key: `STH_dominion_flavour.6001.d`

**Tooltip:** *One of our ships will be randomly dismantled in order to provide materials to build the Dominion an additional fleet.* (key `STH_dominion_flavour.6001.d.tooltip`)

### Shows if

The option is only shown if:

- Is player-controlled
- Fleets: more than 2

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Science Ship** OR Ship size is **Colony Ship**
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Unassign leader
  - Destroy Ship: THIS
- Set country flag *"dominion_member_tribute_shipbuilder"* (30 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
  - Remember this as target *"dom_owner_target"*
  - Set country flag *"dominion_member_tribute_ships"* (30 days)
  - Trigger event [STH_dominion_flavour.6006](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) after 4 days
- **Add Trust:**
  - `amount = 50`
  - Who: Event Target:Dom Owner Target

### Triggers events

- [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`)
- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) (`STH_dominion_flavour.6006`)

### Flags set

`dominion_member_tribute_shipbuilder`, `dominion_member_tribute_ships`

## Option 5 of 6: Offer \[tribute_system.GetName\].

Button text key: `STH_dominion_flavour.6001.e`

**Tooltip:** *The starbase within \[tribute_system.GetName\] will be transfered over to the Dominion along with any planets and resources within it.* (key `STH_dominion_flavour.6001.e.tooltip`)

### Shows if

The option is only shown if:

- Is player-controlled
- Num Starbases: more than 3
- Target "tribute system" exists

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"tribute_system"* is set
  - **Starbase:**
    - Transfer ownership to: Target "the dominion"
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
  - Remember this as target *"dom_owner_target"*
  - Set country flag *"dominion_member_tribute_system"* (30 days)
- **Add Trust:**
  - `amount = 70`
  - Who: Event Target:Dom Owner Target

### Triggers events

- [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`)

### Flags set

`dominion_member_tribute_system`

## Option 6 of 6: They shall have nothing from us.

Button text key: `STH_dominion_flavour.6001.f`

**Tooltip:** *No tribute will be made to the Dominion and we shall live with the consequences of that decision.* (key `STH_dominion_flavour.6001.f.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - **Pick a random owned ship:**
        - **Where:**
          - Is In Combat: **no**
        - Destroy Ship: This
      - **Pick a random country:**
        - **Where:**
          - Country flag *"the_dominion"* is set
        - Set country flag *"dominion_member_tribute_punish_ship"* (30 days)
    - **25:**
      - **Pick a random owned planet:**
        - **Where:**
          - Is not the capital
        - +25 Add Planet Devastation
      - **Pick a random country:**
        - **Where:**
          - Country flag *"the_dominion"* is set
        - Set country flag *"dominion_member_tribute_punish_planet"* (30 days)
    - **30:**
      - **Pick a random owned leader:**
        - **Where:**
          - Is the ruler
        - **Kill leader:**
          - Show Notification: **yes**
      - **Pick a random country:**
        - **Where:**
          - Country flag *"the_dominion"* is set
        - Set country flag *"dominion_member_tribute_punish_leader"* (30 days)
    - **20:**
      - **Pick a random country:**
        - **Where:**
          - Country flag *"the_dominion"* is set
        - Set country flag *"dominion_member_tribute_punish_nothing"* (30 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
  - Remember this as target *"dom_owner_target"*
  - Set country flag *"dominion_member_tribute_punish"* (30 days)
- **Add Trust:**
  - `amount = -25`
  - Who: Event Target:Dom Owner Target

### Triggers events

- [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`)

### Flags set

`dominion_member_tribute_punish`, `dominion_member_tribute_punish_leader`, `dominion_member_tribute_punish_nothing`, `dominion_member_tribute_punish_planet`, `dominion_member_tribute_punish_ship`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`) - from option 2, option 3, option 4, option 5, option 6
- [`STH_dominion_flavour.6005`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md) - from option 1
- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) (`STH_dominion_flavour.6006`) - from option 4

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md)
- depth 1: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (`STH_dominion_flavour.6001`) <- **this event**
- depth 2: [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`)
- depth 2: [`STH_dominion_flavour.6005`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md)
- depth 2: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) (`STH_dominion_flavour.6006`)
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6003.md) (`STH_dominion_flavour.6003`)
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6004.md) (`STH_dominion_flavour.6004`)

## Flags set by this event

`dominion_member_tribute_energy`, `dominion_member_tribute_punish`, `dominion_member_tribute_punish_leader`, `dominion_member_tribute_punish_nothing`, `dominion_member_tribute_punish_planet`, `dominion_member_tribute_punish_ship`, `dominion_member_tribute_resources`, `dominion_member_tribute_shipbuilder`, `dominion_member_tribute_ships`, `dominion_member_tribute_system`, `tribute_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
