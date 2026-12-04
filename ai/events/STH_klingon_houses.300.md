# High Stewardship within the Empire

- **Type:** Event
- **ID:** `STH_klingon_houses.300`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.300](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** High Stewardship within the Empire (text key `STH_klingon_houses.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

My Chancellor, \[new_klingon_great_house.GetName\] stands ready to support the Empire. Give us the opportunity to rule a world on behalf of the Empire, we shall rule with honour and bring glory to the Empire and \[new_klingon_great_house.GetName\].

## Description variant 2 of 3

The \[new_klingon_great_house.GetName\] stands before you \[Root.GetRulerTitle\] \[Root.GetRulerName\] ready to demonstrate what real leadership looks like, grant us a world within the Empire and we shall make it prosper, failure to do so will only further heighten our distaste for your leadership.

## Description variant 3 of 3

Chancellor, whilst you lead our mighty Empire, \[new_klingon_great_house.GetName\] grows strong and powerful, let us rule one of the worlds within the Empire and make it prosper in your name.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Is independent
- **None of these:**
  - Country flag *"federation_integration_kdf_great_houses_integrate"* is set
  - Country flag *"federation_integration_kdf_great_houses_pirate"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"great_house_ignore"* (5 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"new_created_great_house"* is set
  - Remember this as target *"new_klingon_great_house"*
- **Random Planet Within Border:**
  - **Where:**
    - Is not the capital
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 0.1`
      - **The planet:**
        - Has Carrier Flag: Klingon House Shipyard
  - Remember this as target *"klingon_alt_planet"*
  - **The planet:**
    - Set Carrier Flag: Klingon House Shipyard
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
    - Is Under Colonization: **no**
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Boreth Planet
      - **The planet:**
        - Has Carrier Flag: Khitomer Planet
      - **The planet:**
        - Has Carrier Flag: Rura Penthe
      - **The planet:**
        - Has Carrier Flag: Planet Qunos
  - *Log: "\[THIS.GetName\] - seletcted"*
  - Remember this as target *"klingon_house_target_planet"*
  - **The planet:**
    - Set Carrier Flag: Klingon House Target Planet
- **Every Agreement:**
  - **Where:**
    - Agreement Preset: Great House
  - **Set Agreement Preset:**
    - Preset: Great House
    - Apply Terms: **yes**

## Options (3)

1. Rule \[klingon_house_target_planet.GetName\] on behalf of the Empire.
2. These planets remain with the Empire.
3. There are no suitable worlds to govern right now.

## Option 1 of 3: Rule \[klingon_house_target_planet.GetName\] on behalf of the Empire.

Button text key: `STH_klingon_houses.300.a`

### Shows if

The option is only shown if:

- Target "klingon house target planet" exists

### Effects

- **Target "klingon house target planet":**
  - **Carrier Event:**
    - Id: STH Klingon Houses.301
    - `days = 1`
- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Klingon House Target Planet
  - Transfer ownership to: Target "new klingon great house"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "new klingon great house"
  - +10 Add Loyalty
- **Target "klingon house target planet":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[New Klingon Great House.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "new klingon great house"
      - Set fleet flag *"great_house_shipyard"*
      - Set fleet flag *"great_house:"*
      - *@event_target = true*
      - `klingon_house_target_planet = true`
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** prev
        - +130 Distance
        - +45 Angle
- **Target "new klingon great house":**
  - Apply opinion modifier *"opinion_house_granted_stewardship"* towards Target "klingon empire"
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - **Target "new klingon great house":**
    - **Not:** Country flag *"gainedPlanet"* is set

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`great_house:`, `great_house_shipyard`

## Option 2 of 3: These planets remain with the Empire.

Button text key: `STH_klingon_houses.300.b`

### Shows if

The option is only shown if:

- Target "klingon house target planet" exists

### Effects

- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "new klingon great house"
  - -10 Add Loyalty
- **Target "new klingon great house":**
  - Apply opinion modifier *"opinion_house_denied_stewardship"* towards Target "klingon empire"
- **Target "klingon alt planet":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
      - Can Disband: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[New Klingon Great House.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "new klingon great house"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** prev
        - +130 Distance
        - +45 Angle
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days
  - **Every Owned Starbase:**
    - Set Ship Construction Type: Starbase Shipyard

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if
  - **Target "new klingon great house":**
    - Country flag *"gainedPlanet"* is set

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`great_house_shipyard`

## Option 3 of 3: There are no suitable worlds to govern right now.

Button text key: `STH_klingon_houses.300.c`

### Shows if

The option is only shown if:

- **Not:** Target "klingon house target planet" exists

### Effects

- **Target "new klingon great house":**
  - Apply opinion modifier *"opinion_house_no_stewardship"* towards Target "klingon empire"
- **Target "klingon alt planet":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
      - Can Disband: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[New Klingon Great House.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "new klingon great house"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** prev
        - +130 Distance
        - +45 Angle
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days
  - **Every Owned Starbase:**
    - Set Ship Construction Type: Starbase Shipyard

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`great_house_shipyard`

## Triggers (1)

Events this event fires:

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`) <- **this event**
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 3: [`STH_klingon_mechanics_new.1`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.1.md)
- depth 4: [`STH_klingon_houses.2999`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2999.md)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3010.md) (`STH_klingon_houses.3010`)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3015.md) (`STH_klingon_houses.3015`)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3016.md) (`STH_klingon_houses.3016`)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3020.md) (`STH_klingon_houses.3020`)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3026.md) (`STH_klingon_houses.3026`)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3027.md) (`STH_klingon_houses.3027`)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3030.md) (`STH_klingon_houses.3030`)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3031.md) (`STH_klingon_houses.3031`)
- depth 4: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3032.md) (`STH_klingon_houses.3032`)
- depth 4: [`STH_klingon_mechanics.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.90.md)
- depth 4: [Remove planet from Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.102.md) (`STH_klingon_mechanics_new.102`)
- depth 4: [Award Titles and Honours](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.103.md) (`STH_klingon_mechanics_new.103`)
- depth 4: [Dispense Discommendation](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.104.md) (`STH_klingon_mechanics_new.104`)
- depth 4: [Restore House Honour](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.105.md) (`STH_klingon_mechanics_new.105`)
- depth 4: [Commandeer a Fleet](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.106.md) (`STH_klingon_mechanics_new.106`)
- depth 4: [Gift a Fleet](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.107.md) (`STH_klingon_mechanics_new.107`)
- depth 4: [Remove Great House Control of a System](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.110.md) (`STH_klingon_mechanics_new.110`)
- depth 4: [`STH_klingon_mechanics_new.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.90.md)
- depth 5: [House Conflict Resolved](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3011.md) (`STH_klingon_houses.3011`)
- depth 5: [House Conflict Remains](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3012.md) (`STH_klingon_houses.3012`)
- depth 5: [House Conflict Resolved](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3017.md) (`STH_klingon_houses.3017`)
- depth 5: [House Conflict Remains](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3018.md) (`STH_klingon_houses.3018`)
- depth 5: [Ritual Combat](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3021.md) (`STH_klingon_houses.3021`)
- depth 5: [Ritual Combat](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3022.md) (`STH_klingon_houses.3022`)
- depth 5: [Combat ends in statemate](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3023.md) (`STH_klingon_houses.3023`)
- depth 5: [STH_klingon_houses.3028.name](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3028.md) (`STH_klingon_houses.3028`)
- depth 5: [Ritual Combat](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3029.md) (`STH_klingon_houses.3029`)
- depth 5: [\[factionCountryTemp.GetName\] has rebelled](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.120.md) (`STH_klingon_mechanics_new.120`)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`)
- depth 6: [Donation has been accepted](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.301.md) (`STH_klingon_mechanics_new.301`)
- depth 6: [Donation has been rejected](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.302.md) (`STH_klingon_mechanics_new.302`)
- depth 6: [Fleet Transfer](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md) (`STH_klingon_mechanics_new.305`)
- depth 6: [House Turns on the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.306.md) (`STH_klingon_mechanics_new.306`)
- depth 6: [House Remains loyal](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.307.md) (`STH_klingon_mechanics_new.307`)
- depth 7: [A Great House has accepted a bribe](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.304.md) (`STH_klingon_mechanics_new.304`)
- depth 7: [A Great House has rejected a bribe](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.303.md) (`STH_klingon_mechanics_new.303`)
- depth 7: [Great House willing to betray us](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.309.md) (`STH_klingon_mechanics_new.309`)
- depth 7: [Great House remains loyal](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.308.md) (`STH_klingon_mechanics_new.308`)

## Flags set by this event

`great_house:`, `great_house_ignore`, `great_house_shipyard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
