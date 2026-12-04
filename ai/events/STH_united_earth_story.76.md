# Hatchlings

- **Type:** Event
- **ID:** `STH_united_earth_story.76`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.76](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.76)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Hatchlings (text key `STH_united_earth_story.76.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

The Xindi-Insectoid infants that the Enterprise recovered from wreckage of a vessel in the Uhrangei system have grown to adulthood. While raising the infants proved difficult initially, they learned quickly and have fully embraced \[Root.GetSpeciesName\] culture.

The Xindi Council has expressed no desire to repatriate the young adults, and they themselves wish to become productive members of society. Several options have been presented for their resettlement within \[Root.GetName\] space.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "xindi insectoid" exists
- **Then do:**
  - **Create a new species:**
    - Name: Xindi-Insectoid
    - Namelist: Insectoid
    - Class: Insectoid
    - Portrait: Xindi Insectoid
    - **Traits:**
      - Trait: Xindi
      - Trait: Fleeting
      - Trait: Rapid Breeders
      - Trait: Strong
      - Trait: Natural Engineers
      - Ideal Planet Class: Class M (Arid)
  - **Last Created Species:**
    - Remember this globally as target *"xindi_insectoid"*
    - **If the following is true:**
      - Target "xindi mammalian" exists
    - **Then do:**
      - Set Species Identity: Event Target:Xindi Mammalian
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - **Habitability:**
      - Who: Event Target:Xindi Insectoid
      - Value: more than 0.3
    - Is not the capital
  - Remember this as target *"settlePlanet2"*
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - **Habitability:**
      - Who: Event Target:Xindi Insectoid
      - Value: more than 0.3
    - Is not the capital
    - **None of these:**
      - Target "settlePlanet2" exists AND Is the same as Target "settlePlanet2"
  - Remember this as target *"settlePlanet3"*
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - **Habitability:**
      - Who: Event Target:Xindi Insectoid
      - Value: more than 0.3
    - Is not the capital
    - **None of these:**
      - Target "settlePlanet2" exists AND Is the same as Target "settlePlanet2"
      - Target "settlePlanet3" exists AND Is the same as Target "settlePlanet3"
  - Remember this as target *"settlePlanet4"*

## Options (5)

1. Settle on \[Root.Capital.GetName\].
2. Settle on \[settlePlanet2.GetName\].
3. Settle on \[settlePlanet3.GetName\].
4. Settle on \[settlePlanet4.GetName\].
5. Revise list.

## Option 1 of 5: Settle on \[Root.Capital.GetName\].

Button text key: `STH_united_earth_story.76.a`

### Effects

- **The capital planet:**
  - **If the following is true:**
    - Free housing: more than 0
  - **Then do:**
    - **Create Pop Group:**
      - Species: Event Target:Xindi Insectoid
  - **Otherwise:**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
    - **Create Pop Group:**
      - Species: Event Target:Xindi Insectoid

## Option 2 of 5: Settle on \[settlePlanet2.GetName\].

Button text key: `STH_united_earth_story.76.b`

### Shows if

The option is only shown if:

- Target "settlePlanet2" exists

### Effects

- **Target "settlePlanet2":**
  - **Create Pop Group:**
    - Species: Event Target:Xindi Insectoid

## Option 3 of 5: Settle on \[settlePlanet3.GetName\].

Button text key: `STH_united_earth_story.76.c`

### Shows if

The option is only shown if:

- Target "settlePlanet3" exists

### Effects

- **Target "settlePlanet3":**
  - **Create Pop Group:**
    - Species: Event Target:Xindi Insectoid

## Option 4 of 5: Settle on \[settlePlanet4.GetName\].

Button text key: `STH_united_earth_story.76.d`

### Shows if

The option is only shown if:

- Target "settlePlanet4" exists

### Effects

- **Target "settlePlanet4":**
  - **Create Pop Group:**
    - Species: Event Target:Xindi Insectoid

## Option 5 of 5: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.76](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.76.md)

### Triggers events

- [Hatchlings](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.76.md) (`STH_united_earth_story.76`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:Xindi Insectoid
  - +15 Set Age
  - Name: Xixtchixi
  - +5 Skill
  - **Traits:**
    - Trait: Gale-Speed
    - Trait: Aggressive

## Triggered By (1)

Events that fire this event:

- [Hatchlings](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.76.md) (`STH_united_earth_story.76`) - via option 5 "Revise list."

## Triggers (1)

Events this event fires:

- [Hatchlings](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.76.md) (`STH_united_earth_story.76`) - from option 5

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
