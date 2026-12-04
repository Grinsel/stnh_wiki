# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.10`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationTellar` ([image](https://www.stnewhorizons.org/pictures/federationTellar.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The refusal of the Tellarites to return the colAndor scrolls continues to dominate public discourse.

The Andorians now feels that their options short of war are limited, though there is hope that a favoured third party may be able to add to the pressure on the Tellarite government.

**Condition** (this text is used if):

- Target "allyCountry1" exists

## Description variant 2 of 2

The refusal of the Tellarites to return the colAndor scrolls continues to dominate public discourse.

The Andorians now feel that their options short of war are limited, but worse are the rumours of the military elements within the Imperial Guard prepared to take matters into their own hands.

**Condition** (this text is used if):

- **Not:** Target "allyCountry1" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **Opinion:**
      - Who: Root
      - Value: at least 25
    - Has communications with Root
    - **None of these:**
      - Is the same as Root
      - Is the same as Root -> From
  - Remember this as target *"allyCountry1"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **Opinion:**
      - Who: Root
      - Value: at least 25
    - Has communications with Root
    - Target "allyCountry1" exists
    - **None of these:**
      - Is the same as Root
      - Is the same as Root -> From
      - Is the same as Target "allyCountry1"
  - Remember this as target *"allyCountry2"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **Opinion:**
      - Who: Root
      - Value: at least 25
    - Has communications with Root
    - Target "allyCountry2" exists
    - **None of these:**
      - Is the same as Root
      - Is the same as Root -> From
      - Is the same as Target "allyCountry1"
      - Is the same as Target "allyCountry2"
  - Remember this as target *"allyCountry3"*

## Options (4)

1. Ask \[allyCountry1.GetName\].
2. Ask \[allyCountry2.GetName\].
3. Ask \[allyCountry3.GetName\].
4. Worrying.

## Option 1 of 4: Ask \[allyCountry1.GetName\].

Button text key: `STH_tellarite_story.10.a`

### Shows if

The option is only shown if:

- Target "allyCountry1" exists

### Effects

- **Target "allyCountry1":**
  - Trigger event [STH_tellarite_story.11](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) after 7 days

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) (`STH_tellarite_story.11`)

## Option 2 of 4: Ask \[allyCountry2.GetName\].

Button text key: `STH_tellarite_story.10.b`

### Shows if

The option is only shown if:

- Target "allyCountry2" exists

### Effects

- **Target "allyCountry2":**
  - Trigger event [STH_tellarite_story.11](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) after 7 days

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) (`STH_tellarite_story.11`)

## Option 3 of 4: Ask \[allyCountry3.GetName\].

Button text key: `STH_tellarite_story.10.c`

### Shows if

The option is only shown if:

- Target "allyCountry3" exists

### Effects

- **Target "allyCountry3":**
  - Trigger event [STH_tellarite_story.11](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) after 7 days

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) (`STH_tellarite_story.11`)

## Option 4 of 4: Worrying.

Button text key: `STH_tellarite_story.10.d`

### Effects

- **Exclusive Trigger:**
  - **Not:** Target "allyCountry1" exists
- ***Behind the scenes:***
  - Trigger event [STH_tellarite_story.15](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.15.md) after 10 days

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.15.md) (`STH_tellarite_story.15`)

## Triggered By (1)

Events that fire this event:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.4.md) (`STH_tellarite_story.4`) - via option 1 "Unfortunate."

## Triggers (2)

Events this event fires:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) (`STH_tellarite_story.11`) - from option 1, option 2, option 3
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.15.md) (`STH_tellarite_story.15`) - from option 4

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.4.md) (`STH_tellarite_story.4`)
- depth 3: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.10.md) (`STH_tellarite_story.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
