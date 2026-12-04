# Planet Administration

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.101`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.101](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Planet Administration (text key `STH_klingon_mechanics_new.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Qapla', \[Root.Owner.GetRulerTitle\]! We stand ready to take ownership of one of the Empires mighty worlds and govern it with honour.

## Description variant 2 of 3

We stand ready to receive stewardship of a new planet and demonstrate what true leadership looks like.

## Description variant 3 of 3

qaleghqa'neS, Epetai \[Root.Owner.GetRulerName\]. It is I \[houseLeader.GetName\], Gin'tak of our house while you lead the Empire to glory. We stand read to govern a world with honour in your name.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"great_house_ignore"* (5 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryTemp"* is set
  - Remember this as target *"factionCountryTemp"*
  - Set country flag *"new_house_planet"* (2 days)
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"great_house_ignore"* (30 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
      - Is Under Colonization: **no**
      - Is owned by Target "klingon empire"
      - **None of these:**
        - **The planet:**
          - Has Carrier Flag: Boreth Planet
        - **The planet:**
          - Has Carrier Flag: Khitomer Planet
        - **The planet:**
          - Has Carrier Flag: Rura Penthe
        - **The planet:**
          - Has Carrier Flag: Planet Qunos
        - **The planet:**
          - Has Carrier Flag: Narendra 3
    - Remember this as target *"planetChoice1"*
    - **The planet:**
      - Set planet flag *"planetChoice1"* (3 days)
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
      - Is Under Colonization: **no**
      - Is owned by Target "klingon empire"
      - **None of these:**
        - **The planet:**
          - Has Carrier Flag: Boreth Planet
        - **The planet:**
          - Has Carrier Flag: Khitomer Planet
        - **The planet:**
          - Has Carrier Flag: Rura Penthe
        - **The planet:**
          - Has Carrier Flag: Planet Qunos
        - **The planet:**
          - Has Carrier Flag: Narendra 3
        - Target "planetChoice1" exists AND Is the same as Target "planetChoice1"
    - Remember this as target *"planetChoice2"*
    - **The planet:**
      - Set planet flag *"planetChoice2"* (3 days)
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
      - Is Under Colonization: **no**
      - Is owned by Target "klingon empire"
      - **None of these:**
        - **The planet:**
          - Has Carrier Flag: Boreth Planet
        - **The planet:**
          - Has Carrier Flag: Khitomer Planet
        - **The planet:**
          - Has Carrier Flag: Rura Penthe
        - **The planet:**
          - Has Carrier Flag: Planet Qunos
        - **The planet:**
          - Has Carrier Flag: Narendra 3
        - Target "planetChoice1" exists AND Is the same as Target "planetChoice1"
        - Target "planetChoice2" exists AND Is the same as Target "planetChoice2"
    - Remember this as target *"planetChoice3"*
    - **The planet:**
      - Set planet flag *"planetChoice3"* (3 days)
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
      - Is Under Colonization: **no**
      - Is owned by Target "klingon empire"
      - **None of these:**
        - **The planet:**
          - Has Carrier Flag: Boreth Planet
        - **The planet:**
          - Has Carrier Flag: Khitomer Planet
        - **The planet:**
          - Has Carrier Flag: Rura Penthe
        - **The planet:**
          - Has Carrier Flag: Planet Qunos
        - **The planet:**
          - Has Carrier Flag: Narendra 3
        - Target "planetChoice1" exists AND Is the same as Target "planetChoice1"
        - Target "planetChoice2" exists AND Is the same as Target "planetChoice2"
        - Target "planetChoice3" exists AND Is the same as Target "planetChoice3"
    - Remember this as target *"planetChoice4"*
    - **The planet:**
      - Set planet flag *"planetChoice4"* (3 days)
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
      - Is Under Colonization: **no**
      - Is owned by Target "klingon empire"
      - **None of these:**
        - **The planet:**
          - Has Carrier Flag: Boreth Planet
        - **The planet:**
          - Has Carrier Flag: Khitomer Planet
        - **The planet:**
          - Has Carrier Flag: Rura Penthe
        - **The planet:**
          - Has Carrier Flag: Planet Qunos
        - **The planet:**
          - Has Carrier Flag: Narendra 3
        - Target "planetChoice1" exists AND Is the same as Target "planetChoice1"
        - Target "planetChoice2" exists AND Is the same as Target "planetChoice2"
        - Target "planetChoice3" exists AND Is the same as Target "planetChoice3"
        - Target "planetChoice4" exists AND Is the same as Target "planetChoice4"
    - Remember this as target *"planetChoice5"*
    - **The planet:**
      - Set planet flag *"planetChoice5"* (3 days)
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
      - Is Under Colonization: **no**
      - Is owned by Target "klingon empire"
      - **None of these:**
        - **The planet:**
          - Has Carrier Flag: Boreth Planet
        - **The planet:**
          - Has Carrier Flag: Khitomer Planet
        - **The planet:**
          - Has Carrier Flag: Rura Penthe
        - **The planet:**
          - Has Carrier Flag: Planet Qunos
        - **The planet:**
          - Has Carrier Flag: Narendra 3
        - Target "planetChoice1" exists AND Is the same as Target "planetChoice1"
        - Target "planetChoice2" exists AND Is the same as Target "planetChoice2"
        - Target "planetChoice3" exists AND Is the same as Target "planetChoice3"
        - Target "planetChoice4" exists AND Is the same as Target "planetChoice4"
        - Target "planetChoice5" exists AND Is the same as Target "planetChoice5"
    - Remember this as target *"planetChoice6"*
    - **The planet:**
      - Set planet flag *"planetChoice6"* (3 days)

## Options (8)

1. \[planetChoice1.GetName\].
2. \[planetChoice2.GetName\].
3. \[planetChoice3.GetName\].
4. \[planetChoice4.GetName\].
5. \[planetChoice6.GetName\].
6. \[planetChoice5.GetName\].
7. Back.
8. Close channel.

## Option 1 of 8: \[planetChoice1.GetName\].

Button text key: `STH_klingon_mechanics_new.101.b`

### Requires

The option can only be picked if:

- Target "planetChoice1" exists

### Shows if

The option is only shown if:

- Target "planetChoice1" exists

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
  - Set country flag *"great_house_ignore"* (30 days)
- Set country flag *"gainedPlanet"* (720 days)
- **Target "planetChoice1":**
  - **The planet:**
    - Set planet flag *"new_house_planet"* (2 days)
  - **Carrier Event:**
    - Id: STH Klingon Mechanics New.108
    - `days = 1`
- **Target "factionCountryTemp":**
  - Apply opinion modifier *"opinion_house_granted_stewardship"* towards Target "klingon empire"
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: New House Planet
  - Transfer ownership to: Target "factionCountryTemp"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - +20 Add Loyalty
  - **Target "factionCountryTemp":**
    - **Create a new fleet:**
      - **Settings:**
        - Spawn Debris: **no**
        - Is Boss: **no**
      - **Name:**
        - Key: $1$ Shipyard
        - Variable String: \\\[FactionCountryTemp.GetName\]
      - **Effect:**
        - Transfer ownership to: Target "factionCountryTemp"
        - Set fleet flag *"great_house_shipyard"*
        - Set fleet flag *"great_house:"*
        - *@event_target = true*
        - `planetChoice1 = true`
        - **Create a new ship:**
          - Name: Shipyard
          - Random Existing Design: Great House Starbase
          - Graphical Culture: Klingon
          - Prefix: **no**
        - **Set Location:**
          - **Target:** event_target:planetChoice1
    - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`extantHouse`, `gainedPlanet`, `great_house:`, `great_house_ignore`, `great_house_shipyard`, `new_house_planet`

## Option 2 of 8: \[planetChoice2.GetName\].

Button text key: `STH_klingon_mechanics_new.101.c`

### Requires

The option can only be picked if:

- Target "planetChoice2" exists

### Shows if

The option is only shown if:

- Target "planetChoice2" exists

### Effects

- Custom Gui: STH Yellow Option
- Set country flag *"gainedPlanet"* (720 days)
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
  - Set country flag *"great_house_ignore"* (30 days)
- **Target "planetChoice2":**
  - **The planet:**
    - Set planet flag *"new_house_planet"* (2 days)
  - **Carrier Event:**
    - Id: STH Klingon Mechanics New.108
    - `days = 1`
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: New House Planet
  - Transfer ownership to: Target "factionCountryTemp"
- **Target "factionCountryTemp":**
  - Apply opinion modifier *"opinion_house_granted_stewardship"* towards Target "klingon empire"
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - +45 Add Loyalty
- **Target "factionCountryTemp":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[FactionCountryTemp.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "factionCountryTemp"
      - Set fleet flag *"great_house_shipyard"*
      - Set fleet flag *"great_house:"*
      - *@event_target = true*
      - `planetChoice2 = true`
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** event_target:planetChoice2
        - +25 Distance
        - +100 Angle
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`extantHouse`, `gainedPlanet`, `great_house:`, `great_house_ignore`, `great_house_shipyard`, `new_house_planet`

## Option 3 of 8: \[planetChoice3.GetName\].

Button text key: `STH_klingon_mechanics_new.101.d`

### Requires

The option can only be picked if:

- Target "planetChoice3" exists

### Shows if

The option is only shown if:

- Target "planetChoice3" exists

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
  - Set country flag *"great_house_ignore"* (30 days)
- Set country flag *"gainedPlanet"* (720 days)
- **Target "planetChoice3":**
  - Set planet flag *"new_house_planet"* (2 days)
  - **Carrier Event:**
    - Id: STH Klingon Mechanics New.108
    - `days = 1`
- **Target "factionCountryTemp":**
  - Apply opinion modifier *"opinion_house_granted_stewardship"* towards Target "klingon empire"
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: New House Planet
  - Transfer ownership to: Target "factionCountryTemp"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - +45 Add Loyalty
- **Target "factionCountryTemp":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[FactionCountryTemp.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "factionCountryTemp"
      - Set fleet flag *"great_house_shipyard"*
      - Set fleet flag *"great_house:"*
      - *@event_target = true*
      - `planetChoice3 = true`
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** event_target:planetChoice3
        - +90 Distance
        - +290 Angle
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`extantHouse`, `gainedPlanet`, `great_house:`, `great_house_ignore`, `great_house_shipyard`, `new_house_planet`

## Option 4 of 8: \[planetChoice4.GetName\].

Button text key: `STH_klingon_mechanics_new.101.e`

### Requires

The option can only be picked if:

- Target "planetChoice4" exists

### Shows if

The option is only shown if:

- Target "planetChoice4" exists

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
  - Set country flag *"great_house_ignore"* (30 days)
- Set country flag *"gainedPlanet"* (720 days)
- **Target "planetChoice4":**
  - Set planet flag *"new_house_planet"* (2 days)
  - **Carrier Event:**
    - Id: STH Klingon Mechanics New.108
    - `days = 1`
- **Target "factionCountryTemp":**
  - Apply opinion modifier *"opinion_house_granted_stewardship"* towards Target "klingon empire"
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: New House Planet
  - Transfer ownership to: Target "factionCountryTemp"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - +45 Add Loyalty
- **Target "factionCountryTemp":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[FactionCountryTemp.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "factionCountryTemp"
      - Set fleet flag *"great_house_shipyard"*
      - Set fleet flag *"great_house:"*
      - *@event_target = true*
      - `planetChoice4 = true`
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** event_target:planetChoice4
        - +10 Distance
        - +300 Angle
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`extantHouse`, `gainedPlanet`, `great_house:`, `great_house_ignore`, `great_house_shipyard`, `new_house_planet`

## Option 5 of 8: \[planetChoice6.GetName\].

Button text key: `STH_klingon_mechanics_new.101.f`

### Requires

The option can only be picked if:

- Target "planetChoice5" exists

### Shows if

The option is only shown if:

- Target "planetChoice5" exists

### Effects

- Custom Gui: STH Yellow Option
- Set country flag *"gainedPlanet"* (720 days)
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
  - Set country flag *"great_house_ignore"* (30 days)
- **Target "planetChoice5":**
  - Set planet flag *"new_house_planet"* (2 days)
  - **Carrier Event:**
    - Id: STH Klingon Mechanics New.108
    - `days = 1`
- **Target "factionCountryTemp":**
  - Apply opinion modifier *"opinion_house_granted_stewardship"* towards Target "klingon empire"
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: New House Planet
  - Transfer ownership to: Target "factionCountryTemp"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - +45 Add Loyalty
- **Target "factionCountryTemp":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[FactionCountryTemp.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "factionCountryTemp"
      - Set fleet flag *"great_house_shipyard"*
      - Set fleet flag *"great_house:"*
      - *@event_target = true*
      - `planetChoice5 = true`
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** event_target:planetChoice5
        - +110 Distance
        - +45 Angle
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`extantHouse`, `gainedPlanet`, `great_house:`, `great_house_ignore`, `great_house_shipyard`, `new_house_planet`

## Option 6 of 8: \[planetChoice5.GetName\].

Button text key: `STH_klingon_mechanics_new.101.g`

### Requires

The option can only be picked if:

- Target "planetChoice6" exists

### Shows if

The option is only shown if:

- Target "planetChoice6" exists

### Effects

- Custom Gui: STH Yellow Option
- Set country flag *"gainedPlanet"* (720 days)
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
  - Set country flag *"great_house_ignore"* (30 days)
- **Target "planetChoice6":**
  - Set planet flag *"new_house_planet"* (2 days)
  - **Carrier Event:**
    - Id: STH Klingon Mechanics New.108
    - `days = 1`
- **Target "factionCountryTemp":**
  - Apply opinion modifier *"opinion_house_granted_stewardship"* towards Target "klingon empire"
  - **If the following is true:**
    - **Has Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: No Stewardship Options
- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: New House Planet
  - Transfer ownership to: Target "factionCountryTemp"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - +45 Add Loyalty
- **Target "factionCountryTemp":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[FactionCountryTemp.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "factionCountryTemp"
      - Set fleet flag *"great_house_shipyard"*
      - Set fleet flag *"great_house:"*
      - *@event_target = true*
      - `planetChoice6 = true`
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** event_target:planetChoice6
        - +25 Distance
        - +190 Angle
  - Trigger event [STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Triggers events

- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)

### Flags set

`extantHouse`, `gainedPlanet`, `great_house:`, `great_house_ignore`, `great_house_shipyard`, `new_house_planet`

## Option 7 of 8: Back.

Button text key: `STH_klingon_mechanics.103.z`

### Effects

- Custom Gui: STH Yellow Option
- Trigger event [STH_klingon_mechanics_new.100](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md)

### Triggers events

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)

## Option 8 of 8: Close channel.

Button text key: `STH_klingon_mechanics.100.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"factionCountryTemp"* is set
    - Remove country flag *"factionCountryTemp"*

## Triggered By (2)

Events that fire this event:

- [`STH_klingon_mechanics_new.1`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.1.md) - via its own effects (not a specific option)
- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - via option 1 "Grant administration of a planet."

## Triggers (2)

Events this event fires:

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - from option 7
- [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) - from option 1, option 2, option 3, option 4, option 5, option 6

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`) <- **this event**

## Flags set by this event

`extantHouse`, `gainedPlanet`, `great_house:`, `great_house_ignore`, `great_house_shipyard`, `new_house_planet`, `planetChoice1`, `planetChoice2`, `planetChoice3`, `planetChoice4`, `planetChoice5`, `planetChoice6`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
