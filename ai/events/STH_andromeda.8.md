# Incoming hail from Starfleet?

- **Type:** Event
- **ID:** `STH_andromeda.8`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.8](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Incoming hail from Starfleet? (text key `STH_andromeda.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `federation_council_room`
- **Source file:** `STH_andromedan_events.txt`

## Description

Greetings \[Root.GetRulerName\] \[Root.GetRulerName\], you must forgive this intrusion, my crew and I risk much by breaching the Temporal accords to speak with you today but the situation is grave. My name is Fleet Admiral Charles Vance and I am an officer in Starfleet from the 32nd Century.

The enemy you face has been provided with technology from my future and the ability to cross to our galaxy from the Andromeda Galaxy in a bid to launch a preemptive strike against the races of the Milky Way. Their attacks against us in our own time failed and now they hope to destroy all life here to ensure they succeed.

I have heard many stories of the Starfleet of this era and many of you are heroes and legends to us, now we must help you, we can set up a base of operations and bring forth reinforcements to help ensure our future is not lost.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"andromeda_crisis_country"*
- Remember this globally as target *"andromeda_crisis_country"*
- **Create a new country:**
  - Name: 32nd Century Federation
  - Ship Prefix: USS
  - Type: Future Agency
  - Auto Delete: **no**
  - Species: Event Target:HumanSpecies
  - Name List: Future
  - Authority: Democratic
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Federation5.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - blue
      - purple
      - null
      - null
  - **Ethos:**
    - Ethic: Pacifist
    - Ethic: Xenophile
    - Ethic: Egalitarian
  - **Civics:**
    - Civic: Drive for Self Improvement
    - Civic: Spirit of Exploration
- **The newly created country:**
  - Set country flag *"32"*
  - `_united_federation_of_planets = true`
  - Remember this globally as target *"32"*
  - `_united_federation_of_planets = true`
  - **Copy Techs From:**
    - **Target:** event_target:first_federation
  - **Give Technology:**
    - Tech: Directional Paragravitic Impulse Array
  - Set Graphical Culture: Federation 32
  - **Set Faction Hostility:**
    - Become hostile towards no
  - Set country flag *"32C_starfleet_country_for:@event_target:andromeda_crisis_country"*
  - **Create a new leader:**
    - Class: Random Ruler
    - Species: Event Target:HumanSpecies
    - Name: Charles Vance
    - +5 Skill
    - **Traits:**
      - Trait: 32nd Century Officer
      - Trait: Fleet Admiral
    - **Effect:**
      - Change Leader Portrait: CharVance
      - Set leader flag *"32"*
      - `_starfleet_admiral = true`
      - Set leader flag *"charles_vance"*
      - Remember this globally as target *"32"*
      - `_starfleet_admiral = true`
  - Assign leader: Target "32 starfleet admiral"
- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this globally as target *"fed32_spawn_location"*

## Options (4)

1. But what about the timeline?
2. What can you tell us of these attackers?
3. Your help is most welcome.
4. There must be no further impacts to the timeline.

## Option 1 of 4: But what about the timeline?

Button text key: `STH_andromeda.8.a`

### Effects

- **Response text:** The timeline has already been impacted by this invasion, and whilst we will help you we cannot provide you with any details of the future and nor will we provide you with any 32nd Century technology. Our ships will be retrofitted and whilst still powerful by your standards will not risk contamination and disrupting the time stream any further.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What can you tell us of these attackers?

Button text key: `STH_andromeda.8.b`

### Effects

- **Response text:** They are an advanced race from the Andromeda Galaxy, gifted the ability to travel to ours by their counterparts from the future. They seek only to wipe out all life so that they can invade and settle our worlds.
- *Dialog only - no gameplay effects*

## Option 3 of 4: Your help is most welcome.

Button text key: `STH_andromeda.8.c`

### Effects

- Set country flag *"32"*
- `_starfleet_agreement = true`
- **Create a new fleet:**
  - Name: 32nd Century Starfleet Outpost
  - **Settings:**
    - Spawn Debris: **no**
  - **Effect:**
    - Transfer ownership to: Target "32 united federation of planets"
    - **Create a new ship:**
      - Name:
      - Design: NAME 32 Starfleet Hq
    - **Create a new ship:**
      - Name:
      - Design: Starfleet Naval Museum
    - **Create a new ship:**
      - Name:
      - Design: Starfleet Naval Museum
    - **Set Location:**
      - **Target:** event_target:fed32_spawn_location
      - +100 Distance
    - Remember this globally as target *"32"*
    - `_starfleet_hq = true`
    - Set fleet flag *"32"*
    - `_starfleet_hq = true`
    - **Target "32 united federation of planets":**
      - Set Custom Capital Location: Event Target:32 Starfleet Hq
- ***Behind the scenes:***
  - Trigger event [STH_andromeda.10](https://www.stnewhorizons.org/ai/events/STH_andromeda.10.md) after 2 days
  - Trigger event [STH_andromeda.11](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) after 60 days (random delay up to 20 days)
- **Create a new fleet:**
  - Name: 32nd Century Starfleet Outpost
  - **Settings:**
    - Spawn Debris: **no**
  - **Effect:**
    - Transfer ownership to: Target "32 united federation of planets"
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Patrol Frigate
      - Graphical Culture: Federation 32
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Destroyer
      - Graphical Culture: Federation 32
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Cruiser
      - Graphical Culture: Federation 32
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Interdictor
      - Graphical Culture: Federation 32
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Interdictor
      - Graphical Culture: Federation 32
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Assault Vessel
      - Graphical Culture: Federation 32
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Assault Vessel
      - Graphical Culture: Federation 32
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Assault Vessel
      - Graphical Culture: Federation 32
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Flagship
      - Graphical Culture: Federation 32
    - **Set Location:**
      - **Target:** event_target:fed32_spawn_location
      - +100 Distance
    - **Target "32 united federation of planets":**
      - Set Custom Capital Location: Event Target:32 Starfleet Hq

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Future Starfleet base set up](https://www.stnewhorizons.org/ai/events/STH_andromeda.10.md) (`STH_andromeda.10`)
- [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)

## Option 4 of 4: There must be no further impacts to the timeline.

Button text key: `STH_andromeda.8.d`

### Effects

- **Response text:** STH Andromeda.8.D.Response
- Set country flag *"32"*
- `_starfleet_agreement_reject = true`
- Gain Unity +1000, Influence +5000
- ***Behind the scenes:***
  - Trigger event [STH_andromeda.11](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) after 60 days (random delay up to 20 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)

## Triggered By (2)

Events that fire this event:

- [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`) - via option 1 "Devastating loss."
- [Invaders Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.7.md) (`STH_andromeda.7`) - via option 1 "Time for answers."

## Triggers (2)

Events this event fires:

- [Future Starfleet base set up](https://www.stnewhorizons.org/ai/events/STH_andromeda.10.md) (`STH_andromeda.10`) - from option 3
- [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`) - from option 3, option 4

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`) <- **this event**

## Flags set by this event

`32C_starfleet_country_for:@event_target:andromeda_crisis_country`, `andromeda_crisis_country`, `charles_vance`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
