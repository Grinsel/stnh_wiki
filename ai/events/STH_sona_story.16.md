# TIme to get rid of the Baku

- **Type:** Event
- **ID:** `STH_sona_story.16`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.16](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** TIme to get rid of the Baku (text key `STH_sona_story.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bakucollector` ([image](https://www.stnewhorizons.org/pictures/bakucollector.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Our operation on Ba'ku is now ready to progress to the next stage, despite the many hold-ups and pointless beaurcractic nonsense from our so-called partner, we have managed to round up the Ba'ku villagers into the holoship. Despite our promise to relocate them to a new world, we cannot forget the crimes these savages committed against us. They will serve out their remaining days as slaves of the Son'a.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "bakuSpecies" exists
- **Then do:**
  - **Create a new species:**
    - Name: Ba'Ku
    - Class: Humanoid
    - Portrait: Baku
    - Homeworld: Event Target:Baku Planet
    - **Traits:**
      - Trait: Heightened Senses
      - Trait: Natural Engineers
      - Ideal Planet Class: Class M-O (Temperate)
    - **Effect:**
      - Remember this globally as target *"bakuSpecies"*
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - Is not the capital
  - Remember this as target *"bakuPlanet2"*
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - Is not the capital
    - **None of these:**
      - Target "bakuPlanet2" exists AND Is the same as Target "bakuPlanet2"
  - Remember this as target *"bakuPlanet3"*
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - Is not the capital
    - **None of these:**
      - Target "bakuPlanet2" exists AND Is the same as Target "bakuPlanet2"
      - Target "bakuPlanet3" exists AND Is the same as Target "bakuPlanet3"
  - Remember this as target *"bakuPlanet4"*

## Options (5)

1. Relocate to our capital.
2. Relocate to \[bakuPlanet2.GetName\].
3. Relocate to \[bakuPlanet3.GetName\].
4. Relocate to \[bakuPlanet4.GetName\].
5. Revise list.

## Option 1 of 5: Relocate to our capital.

Button text key: `STH_sona_story.16.a`

### Effects

- **The capital planet:**
  - **If the following is true:**
    - Free housing: more than 0
  - **Then do:**
    - **Create Pop Group:**
      - Species: Event Target:BakuSpecies
  - **Otherwise:**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
    - **Create Pop Group:**
      - Species: Event Target:BakuSpecies
  - **Target "bakuSpecies":**
    - **Set Citizenship Type:**
      - Type: Slaves
      - Empire: Event Target:Sona Command
      - Cooldown: **yes**
- Trigger event [STH_sona_story.17](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) after 2 days

### Triggers events

- [Harvest the Planet](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) (`STH_sona_story.17`)

## Option 2 of 5: Relocate to \[bakuPlanet2.GetName\].

Button text key: `STH_sona_story.16.b`

### Shows if

The option is only shown if:

- Target "bakuPlanet2" exists

### Effects

- **Target "bakuPlanet2":**
  - **Create Pop Group:**
    - Species: Event Target:BakuSpecies
- **Target "bakuSpecies":**
  - **Set Citizenship Type:**
    - Type: Slaves
    - Empire: Event Target:Sona Command
    - Cooldown: **yes**
- Trigger event [STH_sona_story.17](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) after 2 days

### Triggers events

- [Harvest the Planet](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) (`STH_sona_story.17`)

## Option 3 of 5: Relocate to \[bakuPlanet3.GetName\].

Button text key: `STH_sona_story.16.c`

### Shows if

The option is only shown if:

- Target "bakuPlanet3" exists

### Effects

- **Target "bakuPlanet3":**
  - **Create Pop Group:**
    - Species: Event Target:BakuSpecies
- **Target "bakuSpecies":**
  - **Set Citizenship Type:**
    - Type: Slaves
    - Empire: Event Target:Sona Command
    - Cooldown: **yes**
- Trigger event [STH_sona_story.17](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) after 2 days

### Triggers events

- [Harvest the Planet](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) (`STH_sona_story.17`)

## Option 4 of 5: Relocate to \[bakuPlanet4.GetName\].

Button text key: `STH_sona_story.16.d`

### Shows if

The option is only shown if:

- Target "bakuPlanet4" exists

### Effects

- **Target "bakuPlanet4":**
  - **Create Pop Group:**
    - Species: Event Target:BakuSpecies
- **Target "bakuSpecies":**
  - **Set Citizenship Type:**
    - Type: Slaves
    - Empire: Event Target:Sona Command
    - Cooldown: **yes**
- Trigger event [STH_sona_story.17](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) after 2 days

### Triggers events

- [Harvest the Planet](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) (`STH_sona_story.17`)

## Option 5 of 5: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_sona_story.16](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md)

### Triggers events

- [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)

## Triggered By (4)

Events that fire this event:

- [Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.13.md) (`STH_sona_story.13`) - via option 2 "The mission is more important."
- [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`) - via option 5 "Revise list."
- [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md) - via its own effects (not a specific option)
- [It doesn't have to take centuries to learn](https://www.stnewhorizons.org/ai/events/STH_sona_story.20.md) (`STH_sona_story.20`) - via option 2 "The Ba'ku must go."

## Triggers (2)

Events this event fires:

- [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`) - from option 5
- [Harvest the Planet](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) (`STH_sona_story.17`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
