# Klingon House Politics

- **Type:** Event
- **ID:** `STH_klingon_houses.3025`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3025](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** Klingon House Politics (text key `STH_klingon_houses.3025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

For too long \[great_house_defender.GetName\] have held on to planet \[accuser_target_planet.GetName\] a world that should be ours by rights. They have squandered the opportunity they have been given and wasted the potential of the world for the Empire.

You must act now and transfer governorship of this world over to our House.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **For any subject where:**
  - Is Great House Country: **yes**
  - Owned planets: at least 1

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "klingon empire.capital scope":**
  - Remember this as target *"klingon_home"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Owned planets: at least 1
  - Remember this as target *"great_house_defender"*
  - Set country flag *"great_house_defender"* (5 days)
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
    - **The planet:**
      - Set planet flag *"accuser_target_planet"* (10 days)
    - Remember this as target *"accuser_target_planet"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
    - Remember this as target *"offering_fleet"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 5`
      - **Opinion Level:**
        - Who: Event Target:Great House Defender
        - Level: at most neutral
  - Remember this as target *"great_house_accuser"*
  - Set country flag *"great_house_accuser"* (5 days)

## Options (3)

1. You are correct and shall rule this planet.
2. We refuse your request.
3. Perhaps they should give you something else.

## Option 1 of 3: You are correct and shall rule this planet.

Button text key: `STH_klingon_houses.3025.a`

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Response text:** We will not let you down my Lord.
- *Log: "\[event_target:accuser_target_planet.GetName\] transfered to \[event_target:great_house_accuser.GetName\]"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Accuser Target Planet
  - Transfer ownership to: Target "great house accuser"
  - **The star system:**
    - **Every Fleet In System:**
      - **Where:**
        - Is owned by Target "great house defender"
        - Ship size is **Great House Starbase**
      - Delete Fleet: This
- **Target "great house accuser":**
  - Apply opinion modifier *"opinion_house_granted_stewardship"* towards Target "klingon empire"
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as Target "great house accuser"
    - +80 Add Loyalty
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[Great House Accuser.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "great house accuser"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** event_target:accuser_target_planet
        - +200 Distance
        - Angle:
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days
- **Target "great house defender":**
  - Apply opinion modifier *"opinion_house_promotion_bad"* towards Target "klingon empire"
  - Apply opinion modifier *"opinion_stole_a_world_from_us"* towards Target "great house accuser"
  - **Every Relation:**
    - **Where:**
      - **Has Relation Flag:**
        - Who: Event Target:Great House Defender
        - Flag: HouseAlliance
    - Apply opinion modifier *"opinion_house_small_ally_insult"* towards Target "great house accuser"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as Target "great house accuser"
    - -80 Add Loyalty
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[Great House Defender.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "great house defender"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** event_target:klingon_home
        - +80 Distance
        - Angle:
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Blocked** if
  - **For any country where:**
    - Country flag *"klingon_ruling_house"* is set
    - Country flag *"great_house_defender"* is set

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`great_house_flavour_cooldown`, `great_house_shipyard`

## Option 2 of 3: We refuse your request.

Button text key: `STH_klingon_houses.3025.b`

### Effects

- **Response text:** You may well regret this decision... my lord.
- Set country flag *"great_house_flavour_cooldown"* (900 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Gain Unity -50, Alloys -70
  - Apply opinion modifier *"opinion_house_sided_against_us"* towards Target "great house accuser"
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_defender"* is set
  - Apply opinion modifier *"opinion_house_granted_stewardship"* towards Target "klingon empire"
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - +60 Add Loyalty
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_accuser"* is set
  - Apply opinion modifier *"opinion_removed_land"* towards Target "klingon empire"
  - Apply opinion modifier *"opinion_house_own_a_world_we_want"* towards Target "great house defender"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as The root scope
    - -60 Add Loyalty

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Flags set

`great_house_flavour_cooldown`

## Option 3 of 3: Perhaps they should give you something else.

Button text key: `STH_klingon_houses.3025.c`

### Shows if

The option is only shown if:

- Target "offering fleet" exists

### Effects

- Set country flag *"great_house_flavour_cooldown"* (900 days)
- Large Fixed Influence Reward: **yes**
- **Target "offering fleet":**
  - Transfer ownership to: Target "great house accuser"

### Flags set

`great_house_flavour_cooldown`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Check Empire Planet Numbers: **yes**
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
    - Check House Planet Numbers: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) - from option 1

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`) <- **this event**

## Flags set by this event

`accuser_target_planet`, `great_house_accuser`, `great_house_defender`, `great_house_flavour_cooldown`, `great_house_shipyard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
