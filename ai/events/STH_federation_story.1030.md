# Plot against the Khitomer Conference

- **Type:** Event
- **ID:** `STH_federation_story.1030`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1030](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Plot against the Khitomer Conference (text key `STH_federation_story.1030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am \[suggested_rura_Leader1.GetName\] and I come to you with worrying news. The attack against the Klingon vessel, for which our officers were arrested was a hoax.

We have found evidence of a plot by members of Starfleet and the Klingon Defence Force to disrupt the peace talks and frame \[ufp_undiscovered_country_leader_rura_penthe.GetName\] for the murders on the Klingon Flagship.

We request permission to extract \[ufp_undiscovered_country_leader_rura_penthe.GetHerHim\] from the prison world of Rura Penthe and then onto Khitomer to expose this plot!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Rura Penthe
  - Remember this as target *"rura_penthe_location"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist OR Is Stnh Commander:
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 2000`
      - Leader flag *"spock"* is set
    - **Modifier:**
      - `add = 100`
      - Leader flag *"scotty"* is set
    - **Modifier:**
      - `add = 100`
      - Leader flag *"pavel_chekov"* is set
    - **Modifier:**
      - `add = 100`
      - Leader flag *"nyotauhura"* is set
    - **Modifier:**
      - `add = 10`
      - Is Hero: **yes**
  - Remember this as target *"suggested_rura_Leader1"*

## Options (7)

1. What evidence did you find?
2. How can anyone escape Rura Penthe?
3. Send an Admiral.
4. Send a Scientist.
5. Send an Admiral.
6. Send a Scientist.
7. Send a Scientist.

## Option 1 of 7: What evidence did you find?

Button text key: `STH_federation_story.1030.a`

### Effects

- **Response text:** We were able to extract the confession from one of the officers involved in the plot, they revealed that we were set up and that they are attempting to force us into war at Khitomer.
- *Dialog only - no gameplay effects*

## Option 2 of 7: How can anyone escape Rura Penthe?

Button text key: `STH_federation_story.1030.b`

### Effects

- **Response text:** A tracker was placed on the Admiral before he was taken prisoner and we believe they will be key to helping expose this plot.
- *Dialog only - no gameplay effects*

## Option 3 of 7: Send an Admiral.

Button text key: `STH_federation_story.1030.c`

### Shows if

The option is only shown if:

- Is player-controlled
- **Any System:**
  - **Any System Planet:**
    - Has Carrier Flag: Rura Penthe
  - Has Access Fleet: Event Target:United Federation Of Planets

### Effects

- **Enable special project:**
  - Name: Rura Penthe Rescue
  - Location: Event Target:Rura Penthe Location
  - Owner: Root

## Option 4 of 7: Send a Scientist.

Button text key: `STH_federation_story.1030.d`

### Shows if

The option is only shown if:

- Is player-controlled
- **Any System:**
  - **Any System Planet:**
    - Has Carrier Flag: Rura Penthe
  - Has Access Fleet: Event Target:United Federation Of Planets

### Effects

- **Enable special project:**
  - Name: Rura Penthe Rescue
  - Location: Event Target:Rura Penthe Location
  - Owner: Root

## Option 5 of 7: Send an Admiral.

Button text key: `STH_federation_story.1030.c`

### Shows if

The option is only shown if:

- Is player-controlled
- **Any System:**
  - **Any System Planet:**
    - Has Carrier Flag: Rura Penthe
  - **Not:** Has Access Fleet: Event Target:United Federation Of Planets

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - Is Rival: Event Target:United Federation Of Planets
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:United Federation Of Planets
      - Modifier: Our Rival
    - End Rivalry: Event Target:United Federation Of Planets
    - **Set Truce:**
      - **Target:** event_target:united_federation_of_planets
      - Type: War
    - Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"
  - **Set Closed Borders:**
    - Who: Event Target:United Federation Of Planets
    - Status: **no**
    - +600 Forced
- **Enable special project:**
  - Name: Rura Penthe Rescue
  - Location: Event Target:Rura Penthe Location
  - Owner: Root
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Fleet flag *"hero_ship"* is set
  - Set Location: Event Target:Rura Penthe Location

## Option 6 of 7: Send a Scientist.

Button text key: `STH_federation_story.1030.d`

### Shows if

The option is only shown if:

- Is player-controlled
- **Any System:**
  - **Any System Planet:**
    - Has Carrier Flag: Rura Penthe
  - **Not:** Has Access Fleet: Event Target:United Federation Of Planets

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - Is Rival: Event Target:United Federation Of Planets
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:United Federation Of Planets
      - Modifier: Our Rival
    - End Rivalry: Event Target:United Federation Of Planets
    - **Set Truce:**
      - **Target:** event_target:united_federation_of_planets
      - Type: War
    - Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"
  - **Set Closed Borders:**
    - Who: Event Target:United Federation Of Planets
    - Status: **no**
    - +600 Forced
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Science Ship**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Fleet flag *"hero_ship"* is set
  - Set Location: Event Target:Rura Penthe Location
- **Enable special project:**
  - Name: Rura Penthe Rescue
  - Location: Event Target:Rura Penthe Location
  - Owner: Root

## Option 7 of 7: Send a Scientist.

Button text key: `STH_federation_story.1030.d`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist OR Is Stnh Commander:
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 200`
      - Leader flag *"spock"* is set
    - **Modifier:**
      - `add = 100`
      - Leader flag *"scotty"* is set
    - **Modifier:**
      - `add = 100`
      - Leader flag *"pavel_chekov"* is set
    - **Modifier:**
      - `add = 100`
      - Leader flag *"nyotauhura"* is set
    - **Modifier:**
      - `add = 50`
      - Is Hero: **yes**
  - Set leader flag *"rura_rescue_leader"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - Is Rival: Event Target:United Federation Of Planets
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:United Federation Of Planets
      - Modifier: Our Rival
    - End Rivalry: Event Target:United Federation Of Planets
    - **Set Truce:**
      - **Target:** event_target:united_federation_of_planets
      - Type: War
    - Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"
  - **Set Closed Borders:**
    - Who: Event Target:United Federation Of Planets
    - Status: **no**
    - +600 Forced
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Fleet flag *"hero_ship"* is set
    - **Modifier:**
      - `factor = 1000`
      - The leader exists
      - **The leader:**
        - Leader flag *"rura_rescue_leader"* is set
  - Set Location: Event Target:Rura Penthe Location
- **Enable special project:**
  - Name: Rura Penthe Rescue
  - Location: Event Target:Rura Penthe Location
  - Owner: Root

### Flags set

`rura_rescue_leader`

## Triggered By (1)

Events that fire this event:

- [Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1019.md) (`STH_federation_story.1019`) - via option 1 "A lenient offer."

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 15.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)
- depth 7: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`)
- depth 8: [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md)
- depth 9: [Klingon Ship attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md) (`STH_federation_story.1015`)
- depth 10: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_federation_story.1016.md) (`STH_federation_story.1016`)
- depth 11: [Federation Doctor arrives](https://www.stnewhorizons.org/ai/events/STH_federation_story.1017.md) (`STH_federation_story.1017`)
- depth 12: [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1024.md) (`STH_federation_story.1024`)
- depth 13: [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1018.md) (`STH_federation_story.1018`)
- depth 14: [Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1019.md) (`STH_federation_story.1019`)
- depth 15: [Plot against the Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1030.md) (`STH_federation_story.1030`) <- **this event**

## Flags set by this event

`rura_rescue_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
