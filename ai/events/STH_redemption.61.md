# Incoming Message

- **Type:** Event
- **ID:** `STH_redemption.61`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.61](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Incoming Message (text key `STH_redemption.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_redemption_events.txt`

## Description

Qapla' \[Root.GetRulerName\] the cowardly Romulans are clearly attempting to bolster the fighting power of our rebel factions, over the past weeks weapons, ships and resources have found their way into the Rebel's hands. We seek the aid of our friends to stop this from happening.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"klingon_chancellor"*
- **Pick a random system:**
  - **Where:**
    - **Any Neighbor System:**
      - Is owned by Target "klingon empire"
  - **Random System Planet:**
    - Remember this as target *"grid_destination_location"*
- **If the following is true:**
  - **Not:** Target "grid destination location" exists
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **Any Neighbor System:**
        - Is owned by Target "romulan star empire"
    - **Random System Planet:**
      - Remember this as target *"grid_destination_location2"*
- **If the following is true:**
  - **None of the following:**
    - Target "grid destination location" exists
    - Target "grid destination location2" exists
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **Any one of:**
        - **The planet:**
          - Has Carrier Flag: Light Of Kahless
        - **The planet:**
          - Has Carrier Flag: Planet Tomed
        - **The planet:**
          - Has Carrier Flag: Bassen Rift Planet
    - Remember this as target *"grid_destination_location"*

## Options (2)

1. Agree to set up a Tachyon Grid.
2. Refuse to aid the Klingons.

## Option 1 of 2: Agree to set up a Tachyon Grid.

Button text key: `STH_redemption.61.a`

### Effects

- **If the following is true:**
  - Target "grid destination location" exists
- **Then do:**
  - **Enable special project:**
    - Name: Tachyon detection grid
    - Location: Event Target:Grid Destination Location
  - **Enable special project:**
    - Name: Tachyon detection grid
    - Location: Event Target:Grid Destination Location
- **If the following is true:**
  - Target "grid destination location2" exists
- **Then do:**
  - **Enable special project:**
    - Name: Tachyon detection grid
    - Location: Event Target:Grid Destination Location2
  - **Enable special project:**
    - Name: Tachyon detection grid
    - Location: Event Target:Grid Destination Location2
- **If the following is true:**
  - Has Special Project: Tachyon detection grid OR Has Special Project: Tachyon detection grid
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Klingon Civil War.
    - Set Situation Flag: Redemption Detection Grid Active
    - Set Situation Locked: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_redemption.62](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Federation agrees to help](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) (`STH_redemption.62`)

## Option 2 of 2: Refuse to aid the Klingons.

Button text key: `STH_redemption.61.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_redemption.63](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Federation refuses to help](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) (`STH_redemption.63`)

## Triggered By (1)

Events that fire this event:

- [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.60.md) (`STH_redemption.60`) - via option 1 "Seek help."

## Triggers (2)

Events this event fires:

- [Federation agrees to help](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) (`STH_redemption.62`) - from option 1
- [Federation refuses to help](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) (`STH_redemption.63`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`)
- depth 1: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- depth 1: [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)
- depth 2: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.60.md) (`STH_redemption.60`)
- depth 2: [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`) <- **this event**
- depth 3: [No sign of any ships](https://www.stnewhorizons.org/ai/events/STH_redemption.65.md) (`STH_redemption.65`)
- depth 4: [Federation agrees to help](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) (`STH_redemption.62`)
- depth 4: [Federation refuses to help](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) (`STH_redemption.63`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
