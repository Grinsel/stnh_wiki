# I Have Been...And Always Shall Be... Your Friend.

- **Type:** Event
- **ID:** `STH_federation_story.923`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.923](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.923)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** I Have Been...And Always Shall Be... Your Friend. (text key `STH_federation_story.923.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_enterprise_damaged` ([image](https://www.stnewhorizons.org/pictures/enterprise_damaged.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

As the Reliant explodes taking with it Khan and his maniacal followers, a warning alarm sounds, the last shot made critical damage to the warp core. The chief Engineer gives the daming news that the only way to prevent a warp core breach is via a terminal sealed away behind a radiation door, the room having been flooded with deadly radiation from the core.

The Captain rushes to main engineering and is presented with three options, abandon ship, enter the radiation filled room or attempt to use all their skill to bring the secondary panel online.

## Trigger Conditions

The event can only fire if:

- The source exists
- Country flag *"united_federation_of_planets"* is set
- **FromFromFrom:**
  - Ship flag *"khans_reliant_wok"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "wrath of khan fed ship" exists
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"wrath_of_khan_fed_leader"* is set
    - **The fleet:**
      - **Pick a random owned ship:**
        - **Weights:**
          - `base = 1`
          - **Modifier:**
            - `add = 1000`
            - Ship flag *"legend_ship"* is set
        - Set ship flag *"wrath_of_khan_fed_ship"*
        - Remember this as target *"wrath_of_khan_fed_ship"*

## Options (4)

1. The secondary access port may save us all.
2. The secondary access port may save us all.
3. Send the Captain into the Radiation.
4. Abandon Ship.

## Option 1 of 4: The secondary access port may save us all.

Button text key: `STH_federation_story.923.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"wrath_of_khan_fed_leader"* is set
  - Is Hero: **yes**

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - **Pick a random owned ship:**
        - **Where:**
          - Ship flag *"wrath_of_khan_fed_ship"* is set
        - Trigger event [STH_federation_story.928](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) after 2 days
    - **5:**
      - **Pick a random owned ship:**
        - **Where:**
          - Ship flag *"wrath_of_khan_fed_ship"* is set
        - Trigger event [STH_federation_story.925](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`)
- [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`)

## Option 2 of 4: The secondary access port may save us all.

Button text key: `STH_federation_story.923.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 500
- Has Influence: Amount: at least 500
- Has Unity: Amount: at least 50

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"wrath_of_khan_fed_leader"* is set
  - Is Hero: **no**

### Effects

- Gain Energy Credits -500, Influence -500, Unity -50
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - **Pick a random owned ship:**
        - **Where:**
          - Ship flag *"wrath_of_khan_fed_ship"* is set
        - Trigger event [STH_federation_story.928](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) after 2 days
    - **40:**
      - **Pick a random owned ship:**
        - **Where:**
          - Ship flag *"wrath_of_khan_fed_ship"* is set
        - Trigger event [STH_federation_story.925](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`

### Triggers events

- [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`)
- [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`)

## Option 3 of 4: Send the Captain into the Radiation.

Button text key: `STH_federation_story.923.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 200
- Has Influence: Amount: at least 50

### Effects

- Gain Energy Credits -200, Influence -50
- **Randomly choose one of:**
  - **70:**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship flag *"wrath_of_khan_fed_ship"* is set
      - Trigger event [STH_federation_story.928](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) after 2 days
  - **30:**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship flag *"wrath_of_khan_fed_ship"* is set
      - Trigger event [STH_federation_story.925](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`)
- [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`)

## Option 4 of 4: Abandon Ship.

Button text key: `STH_federation_story.923.c`

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"wrath_of_khan_fed_ship"* is set
  - Trigger event [STH_federation_story.924](https://www.stnewhorizons.org/ai/events/STH_federation_story.924.md) after 2 days

### Triggers events

- [Abandon Ship](https://www.stnewhorizons.org/ai/events/STH_federation_story.924.md) (`STH_federation_story.924`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_perp`

## Triggers (3)

Events this event fires:

- [Abandon Ship](https://www.stnewhorizons.org/ai/events/STH_federation_story.924.md) (`STH_federation_story.924`) - from option 4
- [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`) - from option 1, option 2, option 3
- [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`) <- **this event**
- depth 1: [Abandon Ship](https://www.stnewhorizons.org/ai/events/STH_federation_story.924.md) (`STH_federation_story.924`)
- depth 1: [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`)
- depth 1: [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`)
- depth 2: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`)
- depth 3: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.927.md) (`STH_federation_story.927`)
- depth 3: [Reliant Salvageable](https://www.stnewhorizons.org/ai/events/STH_federation_story.929.md) (`STH_federation_story.929`)

## Flags set by this event

`wrath_of_khan_fed_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
