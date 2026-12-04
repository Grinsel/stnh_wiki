# Borg Invasion successful

- **Type:** Event
- **ID:** `STH_borg_story.113`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.113](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Borg Invasion successful (text key `STH_borg_story.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_EarthAssimilated1` ([image](https://www.stnewhorizons.org/pictures/EarthAssimilated1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The failure to prevent the Borg from stopping the First Contact between Earth and Vulcan has had ripples through the timeline. The Borg now control Earth, Mars and the Alpha Centauri Systems. The Borg must be stopped.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Earth
  - Remember this as target *"assimilatedPlanet"*
  - **Pick a random country:**
    - **Where:**
      - **Target "assimilatedPlanet":**
        - Has Carrier Flag: Original Owner:@Prev
    - Remember this as target *"assimilatedPlanetOwner"*
  - **Add Threat:**
    - Who: Root
    - `amount = 15`
  - Assimilate Planet: **yes**
  - Transfer ownership to: Target "borgCollective"
  - **The star system -> Starbase:**
    - Transfer ownership to: Target "borgCollective"
  - **The root scope:**
    - **If the following is true:**
      - Target "assimilatedPlanetOwner" exists
      - Is at war with Target "assimilatedPlanetOwner"
    - **Then do:**
      - **Target "assimilatedPlanetOwner":**
        - Assimilate Planet War Exhaustion: **yes**
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Mars
  - Remember this as target *"assimilatedPlanet"*
  - Remember this as target *"assimilatedPlanet_loc"*
  - **Pick a random country:**
    - **Where:**
      - **Target "assimilatedPlanet":**
        - Has Carrier Flag: Original Owner:@Prev
    - Remember this as target *"assimilatedPlanetOwner"*
  - **Add Threat:**
    - Who: Root
    - `amount = 15`
  - Assimilate Planet: **yes**
  - Transfer ownership to: Target "borgCollective"
  - **The star system -> Starbase:**
    - Transfer ownership to: Target "borgCollective"
  - **The root scope:**
    - **If the following is true:**
      - Target "assimilatedPlanetOwner" exists
      - Is at war with Target "assimilatedPlanetOwner"
    - **Then do:**
      - **Target "assimilatedPlanetOwner":**
        - Assimilate Planet War Exhaustion: **yes**
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Alpha Centauri
  - Remember this as target *"assimilatedPlanet"*
  - **Pick a random country:**
    - **Where:**
      - **Target "assimilatedPlanet":**
        - Has Carrier Flag: Original Owner:@Prev
    - Remember this as target *"assimilatedPlanetOwner"*
  - **Add Threat:**
    - Who: Root
    - `amount = 15`
  - Assimilate Planet: **yes**
  - Transfer ownership to: Target "borgCollective"
  - **The star system -> Starbase:**
    - Transfer ownership to: Target "borgCollective"
  - **The root scope:**
    - **If the following is true:**
      - Target "assimilatedPlanetOwner" exists
      - Is at war with Target "assimilatedPlanetOwner"
    - **Then do:**
      - **Target "assimilatedPlanetOwner":**
        - Assimilate Planet War Exhaustion: **yes**
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Deneva Prime
  - Remember this as target *"assimilatedPlanet"*
  - **Pick a random country:**
    - **Where:**
      - **Target "assimilatedPlanet":**
        - Has Carrier Flag: Original Owner:@Prev
    - Remember this as target *"assimilatedPlanetOwner"*
  - **Add Threat:**
    - Who: Root
    - `amount = 15`
  - Assimilate Planet: **yes**
  - Transfer ownership to: Target "borgCollective"
  - **The star system -> Starbase:**
    - Transfer ownership to: Target "borgCollective"
  - **The root scope:**
    - **If the following is true:**
      - Target "assimilatedPlanetOwner" exists
      - Is at war with Target "assimilatedPlanetOwner"
    - **Then do:**
      - **Target "assimilatedPlanetOwner":**
        - Assimilate Planet War Exhaustion: **yes**
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:AssimilatedPlanet Loc
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:AssimilatedPlanet Loc
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:AssimilatedPlanet Loc

## Options (1)

1. The Borg must be stopped.

## Option 1 of 1: The Borg must be stopped.

Button text key: `STH_borg_story.113.a`

### Effects

- Set country flag *"first_contact_complete"*
- **The root scope:**
  - **Add Static War Exhaustion:**
    - Attacker: Event Target:AssimilatedPlanetOwner
    - Location: Event Target:AssimilatedPlanet
    - +1 Value For Planet Destruction
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_first_contact_fleet"* is set
  - Set Event Locked: **no**

### Flags set

`first_contact_complete`

## Triggered By (1)

Events that fire this event:

- [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.106.md) (`STH_borg_story.106`) - via option 1 "History has been re-written."

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.106.md) (`STH_borg_story.106`)
- depth 6: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.113.md) (`STH_borg_story.113`) <- **this event**

## Flags set by this event

`first_contact_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
