# An intervention

- **Type:** Event
- **ID:** `STH_caretaker.13`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.13](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** An intervention (text key `STH_caretaker.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_caretakerArray` ([image](https://www.stnewhorizons.org/pictures/caretakerArray.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The vessel opens hailing frequency claiming to be a trader from the \[contact_species_delta.GetSpeciesName\] and urgently needs help. They are willing to offer whatever assistance they can provide and claim to be an expert in this region. The enemy vessels are closing in and it's clear the small ship would stand no chance of surviving without help, but our ship is in no shape for a confrontation right now.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Delta Quadrant Peaceful Empire: **yes**
  - Remember this as target *"contact_species_delta"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"caretaker_array"* is set
  - Remember this as target *"contact_species_location"*

## Options (4)

1. Provide assistance.
2. We must help!
3. It is too risky.
4. Alien lives do not concern us.

## Option 1 of 4: Provide assistance.

Button text key: `STH_caretaker.13.a`

### Shows if

The option is only shown if:

- Country flag *"VOY_health_good"* is set

### Effects

- Set country flag *"saved_delta_alien"*
- **Target "contact species delta":**
  - **Establish Contact:**
    - Who: Root
    - Location: Event Target:Contact Species Location
  - **Set Faction Hostility:**
    - **Target:** root
    - Set Friendly: **yes**

### Flags set

`saved_delta_alien`

## Option 2 of 4: We must help!

Button text key: `STH_caretaker.13.b`

### Shows if

The option is only shown if:

- Country flag *"VOY_Health_bad"* is set

### Effects

- Set variable *"voyaging_leader_health"* = -5
- Set country flag *"saved_delta_alien"*
- **Target "contact species delta":**
  - **Establish Contact:**
    - Who: Root
    - Location: Event Target:Contact Species Location
  - **Set Faction Hostility:**
    - **Target:** root
    - Set Friendly: **yes**

### Flags set

`saved_delta_alien`

## Option 3 of 4: It is too risky.

Button text key: `STH_caretaker.13.c`

### Shows if

The option is only shown if:

- Is Xenophile OR Country flag *"united_federation_of_planets"* is set

### Effects

- **The owner:**
  - Small Fixed Unity Cost: **yes**
- Set country flag *"VOY_Health_good"*
- Remove country flag *"VOY_Health_bad"*
- Set country flag *"saved_delta_dead"*
- **Target "contact species delta":**
  - **Establish Contact:**
    - Who: Root
    - Location: Event Target:Contact Species Location
  - **Set Faction Hostility:**
    - **Target:** root
    - Become hostile towards yes
  - Set country flag *"delta_alien_dead"*

### Flags set

`delta_alien_dead`, `saved_delta_dead`, `VOY_Health_good`

## Option 4 of 4: Alien lives do not concern us.

Button text key: `STH_caretaker.13.d`

### Shows if

The option is only shown if:

- Is Xenophobe

### Effects

- **The owner:**
  - Medium Fixed Unity Reward: **yes**
- Set country flag *"VOY_Health_bad"*
- Remove country flag *"VOY_Health_good"*
- Set country flag *"saved_delta_dead"*
- **Target "contact species delta":**
  - **Establish Contact:**
    - Who: Root
    - Location: Event Target:Contact Species Location
  - **Set Faction Hostility:**
    - **Target:** root
    - Set Neutral: **yes**
  - Set country flag *"delta_alien_dead"*

### Flags set

`delta_alien_dead`, `saved_delta_dead`, `VOY_Health_bad`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_caretaker.14](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) after 7 days

## Triggered By (1)

Events that fire this event:

- [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`) - via option 1 "On screen."

## Triggers (1)

Events this event fires:

- [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`) <- **this event**

## Flags set by this event

`delta_alien_dead`, `saved_delta_alien`, `saved_delta_dead`, `VOY_Health_bad`, `VOY_Health_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
