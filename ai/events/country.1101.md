# country.1101

- **Type:** Event
- **ID:** `country.1101`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1101](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `country_events_2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this as target *"capital_location"*
- **Pick a random system:**
  - **Where:**
    - **None of these:**
      - space_owner exists
      - Star flag *"hostile_system"* is set
      - Star class is **Black Hole**
      - **Any System Planet:**
        - Has Carrier Flag: Massex 1 Planet
        - Has Carrier Flag: Massex 2 Planet
        - Has Carrier Flag: Massex 3 Planet
        - Has Carrier Flag: Massex 4 Planet
        - Has Carrier Flag: Massex 5 Planet
    - Is Pirate System: **no**
    - **Any System Planet:**
      - Planet class is **Class D (Asteroid)**
    - **Distance:**
      - Source: Event Target:Capital Location
      - Use Bypasses: **no**
      - +1 Min Jumps
      - +8 Max Jumps
  - **Random System Planet:**
    - **Where:**
      - Planet class is **Class D (Asteroid)**
      - Has no owner
    - Set Carrier Flag: Massex 1 Planet
    - Prevent Anomaly: **yes**
    - **The root scope:**
      - **Create a point of interest:**
        - Id: Massex Poi.1
        - Name: Broken Planet
        - Desc: An asteroid belt orbits a star as the only witness to some great cataclysm.
        - Event Chain: Mass Extinction Chain
        - Location: Prev
- **Pick a random system:**
  - **Where:**
    - **None of these:**
      - space_owner exists
      - Star flag *"hostile_system"* is set
      - Star class is **Black Hole**
      - **Any System Planet:**
        - Has Carrier Flag: Massex 1 Planet
        - Has Carrier Flag: Massex 2 Planet
        - Has Carrier Flag: Massex 3 Planet
        - Has Carrier Flag: Massex 4 Planet
        - Has Carrier Flag: Massex 5 Planet
    - Is Pirate System: **no**
    - **Any System Planet:**
      - Planet class is **Class A (Geoactive)**
    - **Distance:**
      - Source: Event Target:Capital Location
      - Use Bypasses: **no**
      - +1 Min Jumps
      - +8 Max Jumps
  - **Random System Planet:**
    - **Where:**
      - Planet class is **Class A (Geoactive)**
      - Has no owner
    - Set Carrier Flag: Massex 2 Planet
    - Prevent Anomaly: **yes**
    - **The root scope:**
      - **Create a point of interest:**
        - Id: Massex Poi.2
        - Name: Burned Planet
        - Desc: This planet wallows in its own infernal crucible.
        - Event Chain: Mass Extinction Chain
        - Location: Prev
- **Pick a random system:**
  - **Where:**
    - **None of these:**
      - space_owner exists
      - Star flag *"hostile_system"* is set
      - Star class is **Black Hole**
      - **Any System Planet:**
        - Has Carrier Flag: Massex 1 Planet
        - Has Carrier Flag: Massex 2 Planet
        - Has Carrier Flag: Massex 3 Planet
        - Has Carrier Flag: Massex 4 Planet
        - Has Carrier Flag: Massex 5 Planet
    - Is Pirate System: **no**
    - **Any System Planet:**
      - Planet class is **Class D (Geomorteus)**
    - **Distance:**
      - Source: Event Target:Capital Location
      - Use Bypasses: **no**
      - +1 Min Jumps
      - +8 Max Jumps
  - **Random System Planet:**
    - **Where:**
      - Planet class is **Class D (Geomorteus)**
      - Has no owner
    - Set Carrier Flag: Massex 3 Planet
    - Prevent Anomaly: **yes**
    - **The root scope:**
      - **Create a point of interest:**
        - Id: Massex Poi.3
        - Name: Desolate Planet
        - Desc: This planet is impressively barren, despite advantageous conditions for sustaining life.
        - Event Chain: Mass Extinction Chain
        - Location: Prev
- **Pick a random system:**
  - **Where:**
    - **None of these:**
      - space_owner exists
      - Star flag *"hostile_system"* is set
      - Star class is **Black Hole**
      - **Any System Planet:**
        - Has Carrier Flag: Massex 1 Planet
        - Has Carrier Flag: Massex 2 Planet
        - Has Carrier Flag: Massex 3 Planet
        - Has Carrier Flag: Massex 4 Planet
        - Has Carrier Flag: Massex 5 Planet
    - Is Pirate System: **no**
    - **Any System Planet:**
      - Planet class is **Class N (Hot Reducing)**
    - **Distance:**
      - Source: Event Target:Capital Location
      - Use Bypasses: **no**
      - +1 Min Jumps
      - +8 Max Jumps
  - **Random System Planet:**
    - **Where:**
      - Planet class is **Class N (Hot Reducing)**
      - Has no owner
    - Set Carrier Flag: Massex 4 Planet
    - Prevent Anomaly: **yes**
    - **The root scope:**
      - **Create a point of interest:**
        - Id: Massex Poi.4
        - Name: Noxious Planet
        - Desc: The toxic fumes that now dominate this planet's atmosphere appear to have originated fairly recently and suddenly.
        - Event Chain: Mass Extinction Chain
        - Location: Prev
- **Pick a random system:**
  - **Where:**
    - **None of these:**
      - space_owner exists
      - Star flag *"hostile_system"* is set
      - Star class is **Black Hole**
      - **Any System Planet:**
        - Has Carrier Flag: Massex 1 Planet
        - Has Carrier Flag: Massex 2 Planet
        - Has Carrier Flag: Massex 3 Planet
        - Has Carrier Flag: Massex 4 Planet
        - Has Carrier Flag: Massex 5 Planet
    - Is Pirate System: **no**
    - **Any System Planet:**
      - Planet class is **Class D (Dwarf Planet)**
    - **Distance:**
      - Source: Event Target:Capital Location
      - Use Bypasses: **no**
      - +1 Min Jumps
      - +8 Max Jumps
  - **Random System Planet:**
    - **Where:**
      - Planet class is **Class D (Dwarf Planet)**
      - Has no owner
    - Set Carrier Flag: Massex 5 Planet
    - Prevent Anomaly: **yes**
    - **The root scope:**
      - **Create a point of interest:**
        - Id: Massex Poi.5
        - Name: Chilly Planet
        - Desc: Astronomical records indicate that this planet was not always a frozen wasteland.
        - Event Chain: Mass Extinction Chain
        - Location: Prev

## Triggered By (1)

Events that fire this event:

- [Mass Extinction](https://www.stnewhorizons.org/ai/events/country.1100.md) (`country.1100`) - via option 1 "For a \[Root.GetSpeciesAdj\] future."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md)
- depth 1: [`country.901`](https://www.stnewhorizons.org/ai/events/country.901.md)
- depth 1: [`country.902`](https://www.stnewhorizons.org/ai/events/country.902.md)
- depth 2: [Wanderlust](https://www.stnewhorizons.org/ai/events/country.1000.md) (`country.1000`)
- depth 2: [Mass Extinction](https://www.stnewhorizons.org/ai/events/country.1100.md) (`country.1100`)
- depth 3: [Wanderlust: With Purpose](https://www.stnewhorizons.org/ai/events/country.1001.md) (`country.1001`)
- depth 3: [`country.1101`](https://www.stnewhorizons.org/ai/events/country.1101.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
