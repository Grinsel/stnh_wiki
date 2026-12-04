# Cry havoc, and let slip the Dogs of War

- **Type:** Event
- **ID:** `STH_federation_story.1045`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1045](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1045)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Cry havoc, and let slip the Dogs of War (text key `STH_federation_story.1045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonTMPEra` ([image](https://www.stnewhorizons.org/pictures/klingonTMPEra.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Be honest, Captain, warrior to warrior. You do prefer it this way, don't you, as it was meant to be? No peace in our time. 'Once more unto the breach, dear friends'.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer Planet
  - Remember this as target *"khitomer_planet_location_chang"*
- Set country flag *"changs_rebellion"*
- **Create a new country:**
  - Name: General Chang'S Rebellion
  - Name List: Klingon
  - Species: Event Target:KlingonSpecies
  - Type: Pirate
  - **Flag:**
    - **Background:**
      - Category: Trek
      - File: Klingon.Dds
    - **Colors:**
      - black
      - red
      - null
      - null
  - **Effect:**
    - Set country flag *"changs_rebellion_country"*
    - Remember this globally as target *"changs_rebellion_country"*
    - **Set Faction Hostility:**
      - Become hostile towards yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Target "changs rebellion country":**
    - **Copy Techs From:**
      - **Target:** prev
    - Establish Communications No Message: Prev
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Target "changs rebellion country":**
    - Establish Communications No Message: Prev
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Create a new fleet:**
    - Name: Chang'S Fleet
    - **Effect:**
      - Transfer ownership to: PREV
      - Set Aggro Range Measure From: Self
      - +800 Set Aggro Range
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Battlecruiser II
        - Graphical Culture: Klingon
        - **Effect:**
          - Set ship flag *"Chang_flagship"*
          - Remember this as target *"changs_flagship"*
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Bird-of-Prey IV
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Bird-of-Prey IV
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Bird-of-Prey IV
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Raider
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Raider
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Battlecruiser
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Battlecruiser
        - Graphical Culture: Klingon
      - Transfer ownership to: Target "changs rebellion country"
      - Set Location: Event Target:Khitomer Planet Location Chang
      - Set Fleet Stance: Aggressive
      - Set fleet flag *"changs_rebellion_fleet"*
      - Remember this globally as target *"changs_rebellion_fleet"*
- **Target "ChangLeader":**
  - **If the following is true:**
    - Target "changs rebellion country" exists
  - **Then do:**
    - Transfer ownership to: Target "changs rebellion country"
    - Remember this globally as target *"changs_rebellion_country_leader"*
    - Set leader flag *"changs_rebellion_country_leader"*
- **If the following is true:**
  - Target "changs rebellion fleet" exists
  - Target "changs rebellion country leader" exists
- **Then do:**
  - **Target "changs rebellion fleet":**
    - Assign leader: Target "changs rebellion country leader"
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Hero: **no**
      - Is Named Leader: **no**
      - Is Stnh Commander: **yes**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 1000`
        - Leader flag *"cartwright"* is set
      - **Modifier:**
        - `factor = 100`
        - Has **Militarist** ethic
      - **Modifier:**
        - `factor = 10`
        - Has **Fanatic Militarist** ethic
    - Set leader flag *"chang_rebellion_traitor"*
    - Remember this globally as target *"chang_rebellion_traitor"*
    - Transfer ownership to: Target "changs rebellion country"

## Options (1)

1. To be or not to be?

## Option 1 of 1: To be or not to be?

Button text key: `STH_federation_story.1045.a`

### Effects

- Set global flag *"changs_rebellion"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Create a new fleet:**
    - Name: Traitor'S Fleet
    - **Effect:**
      - Transfer ownership to: PREV
      - Set Aggro Range Measure From: Self
      - +800 Set Aggro Range
      - **Create Ship Design:**
        - Design: Reliant
      - **Create a new ship:**
        - Name:
        - Design: Last Created Design
        - Graphical Culture: In Federation
        - **Effect:**
          - Set ship flag *"traitor_flagship"*
          - Remember this as target *"traitor_flagship"*
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Bird-of-Prey IV
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Bird-of-Prey IV
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Bird-of-Prey IV
        - Graphical Culture: Klingon
      - Transfer ownership to: Target "changs rebellion country"
      - Set Location: Event Target:Khitomer Planet Location Chang
      - Set Fleet Stance: Aggressive
      - Set fleet flag *"changs_traitor_fleet"*
      - Remember this globally as target *"changs_traitor_fleet"*
- **If the following is true:**
  - Target "changs traitor fleet" exists
  - Target "chang rebellion traitor" exists
- **Then do:**
  - **Target "changs traitor fleet":**
    - Assign leader: Target "chang rebellion traitor"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_federation_story.1060](https://www.stnewhorizons.org/ai/events/STH_federation_story.1060.md)

### Triggers events

- [We've been Betrayed!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1060.md) (`STH_federation_story.1060`)

### Flags set

`changs_rebellion`, `changs_traitor_fleet`, `traitor_flagship`

## Triggered By (4)

Events that fire this event:

- [Leaders Assassinated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1040.md) (`STH_federation_story.1040`) - via option 1 "This is a tragedy."
- [Federation President Killed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1042.md) (`STH_federation_story.1042`) - via option 1 "This is a tragedy."
- [Assassin Captured!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1054.md) (`STH_federation_story.1054`) - via option 1 "The traitor must die."
- [Assassin Captured!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1055.md) (`STH_federation_story.1055`) - via option 1 "The traitor must die."

## Triggers (1)

Events this event fires:

- [We've been Betrayed!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1060.md) (`STH_federation_story.1060`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 16.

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
- depth 9: [Asassination attempted foiled](https://www.stnewhorizons.org/ai/events/STH_federation_story.1027.md) (`STH_federation_story.1027`)
- depth 10: [`STH_federation_story.1029`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md)
- depth 11: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`)
- depth 12: [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) (`STH_federation_story.1035`)
- depth 13: [Wrong us... shall we not revenge?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md) (`STH_federation_story.1037`)
- depth 14: [Constant as the northern star...](https://www.stnewhorizons.org/ai/events/STH_federation_story.1038.md) (`STH_federation_story.1038`)
- depth 15: [Assassin Captured!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1055.md) (`STH_federation_story.1055`)
- depth 16: [Cry havoc, and let slip the Dogs of War](https://www.stnewhorizons.org/ai/events/STH_federation_story.1045.md) (`STH_federation_story.1045`) <- **this event**

## Flags set by this event

`Chang_flagship`, `chang_rebellion_traitor`, `changs_rebellion`, `changs_rebellion_country`, `changs_rebellion_country_leader`, `changs_rebellion_fleet`, `changs_traitor_fleet`, `traitor_flagship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
