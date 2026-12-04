# Message from notorious pirate

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.30`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.30](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Message from notorious pirate (text key `STH_MirrorUniverse_tng_event.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

Illustrious Emperor, your favourite and loyal pirate Lord Harcourt Fenton Mudd brings you the best gifts, and I have something exciting to trade with you today.

The location and means to travel to a facility in another universe parallel to our own. Once there my contact will smuggle out plans for a new warship of untold power, that will make your empire the envy of its rivals.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Mirror Scenario: **yes**
    - Years passed: at least 50
  - **All of:**
    - Has Tng Era Mirror Scenario: **no**
    - Sth Mirror Maps: **yes**
    - Years passed: at least 220
- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"altamidMessageReceived"*
- Remember this globally as target *"mudd_country_receiver"*
- **Create a new country:**
  - Name: Mudd'S Emporium
  - Type: Pirate
  - Species: Last Created Species
  - Name List: Human
  - Flag:
  - **Effect:**
    - Set Graphical Culture: Mercenary 01
    - Set country flag *"sth_event_country"*
    - Set country flag *"event_mudds_country"*
    - Remember this globally as target *"event_mudds_country"*
    - **Copy Techs From:**
      - **Target:** event_target:terran_empire
    - Establish Communications No Message: Event Target:Terran Empire
- **The newly created country:**
  - Remember this globally as target *"muddsCountry"*
  - **Create a new leader:**
    - Class: Commander
    - Name: Harcourt Fenton Mudd
    - Species: Event Target:HumanSpecies
    - Gender: Male
    - +4 Skill
    - **Effect:**
      - Change Leader Portrait: CharHMudd Old
  - **The newly created leader:**
    - Remember this globally as target *"harry_mudd"*

## Options (3)

1. We shall pay your price.
2. We will take it by force.
3. We have no time for such nonsense.

## Option 1 of 3: We shall pay your price.

Button text key: `STH_MirrorUniverse_tng_event.30.a`

### Requires

The option can only be picked if:

- Has Latinum: Amount: at least 250

### Effects

- Gain Latinum -250
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"event_mudds_country"* is set
    - Destroy country: yes

## Option 2 of 3: We will take it by force.

Button text key: `STH_MirrorUniverse_tng_event.30.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_MirrorUniverse_tng_event.31](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.31.md) after 1 days
    - **30:**
      - Trigger event [STH_MirrorUniverse_tng_event.32](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.32.md) after 1 days
    - **20:**
      - Trigger event [STH_MirrorUniverse_tng_event.33](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.33.md) after 1 days

### Triggers events

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.31.md) (`STH_MirrorUniverse_tng_event.31`)
- [Mudd Attempts to flee!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.32.md) (`STH_MirrorUniverse_tng_event.32`)
- [Mudd Destroyed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.33.md) (`STH_MirrorUniverse_tng_event.33`)

## Option 3 of 3: We have no time for such nonsense.

Button text key: `STH_MirrorUniverse_tng_event.30.c`

### Effects

- Set country flag *"terran_tng_defiant_capture_reject"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Flags set

`terran_tng_defiant_capture_reject`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (3)

Events this event fires:

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.31.md) (`STH_MirrorUniverse_tng_event.31`) - from option 2
- [Mudd Attempts to flee!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.32.md) (`STH_MirrorUniverse_tng_event.32`) - from option 2
- [Mudd Destroyed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.33.md) (`STH_MirrorUniverse_tng_event.33`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Message from notorious pirate](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.30.md) (`STH_MirrorUniverse_tng_event.30`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Message from notorious pirate](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.30.md) (`STH_MirrorUniverse_tng_event.30`) <- **this event**
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.31.md) (`STH_MirrorUniverse_tng_event.31`)
- depth 1: [Mudd Attempts to flee!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.32.md) (`STH_MirrorUniverse_tng_event.32`)
- depth 1: [Mudd Destroyed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.33.md) (`STH_MirrorUniverse_tng_event.33`)

## Flags set by this event

`altamidMessageReceived`, `event_mudds_country`, `sth_event_country`, `terran_tng_defiant_capture_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
