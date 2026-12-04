# Khitomer System under attack

- **Type:** Event
- **ID:** `STH_klingon_story.2000`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2000](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer System under attack (text key `STH_klingon_story.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_khitomer1` ([image](https://www.stnewhorizons.org/pictures/KhitomerPlanet.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Reports are coming in from the Khitomer system, hostile ships have been sighted at the edge of the system with weapons active. The planetary defences around Khitomer do not seem to be responding and there is a thriving colony of Klingons living on the planet. This could become a massacre.

## Description variant 2 of 2

An armada of attack ships have been reported heading deep into the Khitomer system, our outer system defences appear ineffectual, leaving the planet open to attack. Many in the high council fear that this could become a massacre.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- Country flag *"klingon_empire"* is set
- **Not:** Country flag *"khitomer_attack"* is set
- **Not:** Country flag *"romulan_star_empire"* is set
- Sth Random Maps: **no**
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: at least 195
    - Years passed: fewer than 225
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: at least 43
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Khitomer Planet
- Is independent

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Khitomer Planet
  - Remember this as target *"khitomer_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer V
  - Remember this as target *"khitomer_system"*
- Set country flag *"khitomer_attack"*
- Set country flag *"khitomer_crisis"* (5000 days)

## Options (5)

1. Request help from the UFP.
2. Request help from the Son'a.
3. Request help from the Gorn.
4. Request help from the Suliban.
5. Request help from the Suliban.

## Option 1 of 5: Request help from the UFP.

Button text key: `STH_klingon_story.2000.a`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"united_federation_of_planets"* is set
  - **Not:** Is at war with The root scope

### Effects

- *Log: "ufp"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Remember this globally as target *"rescueCountry"*
  - Set country flag *"khitomer_attack_rescuer"*
  - **The owner:**
    - Trigger event [STH_klingon_story.2001](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) after 2 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 70`
- **More likely (x200)** if
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is player-controlled

### Triggers events

- [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`)

### Flags set

`khitomer_attack_rescuer`

## Option 2 of 5: Request help from the Son'a.

Button text key: `STH_klingon_story.2000.b`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"sona_command"* is set
  - **Not:** Is at war with The root scope

### Effects

- *Log: "sona"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sona_command"* is set
  - Remember this globally as target *"rescueCountry"*
  - Set country flag *"khitomer_attack_rescuer"*
  - Trigger event [STH_klingon_story.2001](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) after 2 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x200)** if
  - **For any country where:**
    - Country flag *"sona_command"* is set
    - Is player-controlled

### Triggers events

- [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`)

### Flags set

`khitomer_attack_rescuer`

## Option 3 of 5: Request help from the Gorn.

Button text key: `STH_klingon_story.2000.c`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"gorn_empire"* is set
  - **Not:** Is at war with The root scope

### Effects

- *Log: "gorn"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"gorn_empire"* is set
  - Remember this globally as target *"rescueCountry"*
  - Set country flag *"khitomer_attack_rescuer"*
  - Trigger event [STH_klingon_story.2001](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) after 2 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`
- **More likely (x200)** if
  - **For any country where:**
    - Country flag *"gorn_empire"* is set
    - Is player-controlled

### Triggers events

- [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`)

### Flags set

`khitomer_attack_rescuer`

## Option 4 of 5: Request help from the Suliban.

Button text key: `STH_klingon_story.2000.d`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"suliban_cabal"* is set
  - **Not:** Is at war with The root scope

### Effects

- *Log: "suliban"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"suliban_cabal"* is set
  - Remember this globally as target *"rescueCountry"*
  - Set country flag *"khitomer_attack_rescuer"*
  - Trigger event [STH_klingon_story.2001](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) after 2 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x200)** if
  - **For any country where:**
    - Country flag *"suliban_cabal"* is set
    - Is player-controlled

### Triggers events

- [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`)

### Flags set

`khitomer_attack_rescuer`

## Option 5 of 5: Request help from the Suliban.

Button text key: `STH_klingon_story.2000.d`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Set country flag *"khitomer_attack_no_options"*
- *Log: "STH_klingon_story.2000 - no available options"*

### Flags set

`khitomer_attack_no_options`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Every Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "rescueCountry"
      - Is the same as The root scope
    - **Not:** Country flag *"khitomer_attack_rescuer"* is set
    - Has communications with The root scope
    - Has communications with Target "klingon empire"
  - Trigger event [STH_klingon_story.2002](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2002.md) after 2 days (random delay up to 3 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (2)

Events this event fires:

- [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`) - from option 1, option 2, option 3, option 4
- [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2002.md) (`STH_klingon_story.2002`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`) <- **this event**
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`)
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2002.md) (`STH_klingon_story.2002`)
- depth 2: [Devastating Attack in Khitomer System](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) (`STH_klingon_story.2003`)
- depth 3: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2004.md) (`STH_klingon_story.2004`)
- depth 3: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) (`STH_klingon_story.2007`)
- depth 4: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2005.md) (`STH_klingon_story.2005`)
- depth 5: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2006.md) (`STH_klingon_story.2006`)

## Flags set by this event

`khitomer_attack`, `khitomer_attack_no_options`, `khitomer_attack_rescuer`, `khitomer_crisis`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
