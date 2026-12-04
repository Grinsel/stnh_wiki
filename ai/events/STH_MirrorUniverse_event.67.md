# Aggressive Negotiations

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.67`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.67](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.67)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Aggressive Negotiations (text key `STH_MirrorUniverse_event.67.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:terran_mirrorMirror_colony_planet`
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[Root.GetName\] Intelligence has detected a planet with an unusually high concentration of dilithium deposits on the surface. \[terran_mirrorMirror_colony_planet.GetName\], which is in the \[terran_mirrorMirror_colony_system.GetName\] system, is currently inhabited by a prewarp civilisation known as the \[terran_mirrorMirror_colony_species.GetName\]. Standard procedure dictates that the world is invaded, its people subjugated and enslaved, and its resources extracted. However, due to the large amount of dilithium present, it is feared that any attack on the surface could result in setting of a chain reaction, destroying the dilithium and the planet itself.

It has been decided that a ship must be sent to \[terran_mirrorMirror_colony_planet.GetName\] to make the \[terran_mirrorMirror_colony_species.GetName\] surrender the dilithium. If they will not do so willingly, \[Root.GetName\] Fleet Command has given authorisation for the planet to be bombarded, so as to not let the dilithium fall into someone else's hands.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet -> The star system:**
  - **Closest System:**
    - +10 Min Steps
    - **Where:**
      - **Any System Planet:**
        - Is Colonizable: **yes**
        - Has Anomaly: **no**
        - **Is Surveyed:**
          - Who: ROOT
          - Status: **no**
      - Has Access Fleet: Root
      - Is Pirate System: **no**
      - **None of these:**
        - Star flag *"hostile_system"* is set
        - Star flag *"capital_system"* is set
        - Star class is **Black Hole**
        - space_owner exists
    - Remember this globally as target *"terran_mirrorMirror_colony_system"*
    - Set star flag *"terran_mirrorMirror_colony_system"*
    - **Random System Planet:**
      - **Where:**
        - Is Colonizable: **yes**
        - Has Anomaly: **no**
        - **Is Surveyed:**
          - Who: ROOT
          - Status: **no**
      - Remember this globally as target *"terran_mirrorMirror_colony_planet"*
      - Set Carrier Flag: Terran MirrorMirror Colony Planet
      - **Set Surveyed:**
        - Surveyed: **yes**
        - Surveyor: ROOT
      - **Create a new species:**
        - Name:
        - Class: Humanoid
        - Portrait:
        - Homeworld: THIS
        - **Traits:**
          - Trait: Random Traits
      - **Last Created Species:**
        - Remember this globally as target *"terran_mirrorMirror_colony_species"*
      - **Create a new country:**
        - Name:
        - Authority:
        - **Civics:**
          - Civic: Increasing Urbanization
          - Civic: Atmospheric Pollution
        - Species: Last Created Species
        - Ethos:
        - Flag:
        - Type: Primitive
        - **Effect:**
          - Set country flag *"sth_event_country"*
      - **The newly created country:**
        - Set Graphical Culture: Industrial 01
        - Remember this globally as target *"terran_mirrorMirror_colony_country"*
        - Establish Communications No Message: Root
        - Set country flag *"terran_mirrorMirror_colony_country"*
        - **Randomly choose one of:**
          - **25:**
            - Set country flag *"industrial_age"*
            - Set Pre Ftl Age: Industrial Age
          - **25:**
            - Set country flag *"machine_age"*
            - Set Pre Ftl Age: Machine Age
          - **25:**
            - Set country flag *"atomic_age"*
            - Set Pre Ftl Age: Atomic Age
          - **25:**
            - Set country flag *"early_space_age"*
            - Set Pre Ftl Age: Early Space Age
      - **Create Colony:**
        - Owner: Last Created Country
        - Species: Last Created
        - Ethos: Owner
      - **Create Pop Group:**
        - Species: Last Created
      - **Create Pop Group:**
        - Species: Last Created
      - **Create Pop Group:**
        - Species: Last Created
      - Build: **Regional Capitals**
      - Add district: **Agricultural District**
      - Add district: **Agricultural District**
      - Add deposit: **Dilithium Caverns**

## Options (1)

1. Set a course!

## Option 1 of 1: Set a course!

Button text key: `STH_MirrorUniverse_event.67.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"mirrorMirror_event_begun"*
- **Begin event chain:**
  - Event Chain: Terran MirrorMirror Chain
  - **Target:** THIS
- **Enable special project:**
  - Name: Contact Primitives
  - Location: Event Target:Terran MirrorMirror Colony Planet
  - Owner: Root

### Flags set

`mirrorMirror_event_begun`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `terran_mirrorMirror_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_empire_fleet`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (2):** [No Mercy](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.81.md) (`STH_MirrorUniverse_event.81`), [Enslaved Diplomacy](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.82.md) (`STH_MirrorUniverse_event.82`)

## Flags set by this event

`atomic_age`, `early_space_age`, `industrial_age`, `machine_age`, `mirrorMirror_event_begun`, `sth_event_country`, `terran_mirrorMirror_colony_country`, `terran_mirrorMirror_colony_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
