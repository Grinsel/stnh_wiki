# Ship has been Sabotaged

- **Type:** Event
- **ID:** `STH_situation.32`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.32](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.32)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Ship has been Sabotaged (text key `STH_situation.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_situation_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

We have received reports that \[target_ship.GetName\] has suffered a massive explosion whilst on patrol, the ship had recently picked up a trading party from the Gamma Quadrant, who appears to have vanished in the accident.

## Description variant 2 of 3

We have gotten word that \[target_ship.GetName\] has suffered serious engine damage whilst on duty, the ship had recently taken onboard a new engineering team to test a number of improvements to the Warp Drive.

Strangely Starfleet security can find no trace of the team or any record of them leaving their previous location.

## Description variant 3 of 3

We have received an alarming report from one of our monitoring stations, the \[target_ship.GetName\] appears to have suffered a warp core malfunction whilst in transit, resulting in the loss of most of the crew.

The ship was only recently under repair and refit passing its checks with flying colours.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned ship:**
    - **Where:**
      - **None of these:**
        - Ship size is **Nor-Class Station**
        - Ship size is **Deep Space Station**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 1000`
        - Ship flag *"recent_travel_to_gamma_quad"* is set
    - Remember this as target *"target_ship"*

## Options (3)

1. How could this have happened?
2. How could this have happened?
3. How could this have happened?

## Option 1 of 3: How could this have happened?

Button text key: `STH_situation.32.a`

### Shows if

The option is only shown if:

- Has Situation Flag: STH Situation.31 A

### Effects

- **The owner:**
  - **Target "target ship":**
    - +0.75 Reduce Hp Percent
- +10 Add Situation Progress

## Option 2 of 3: How could this have happened?

Button text key: `STH_situation.32.a`

### Shows if

The option is only shown if:

- Has Situation Flag: STH Situation.31 B

### Effects

- **The owner:**
  - **Target "target ship":**
    - Apply modifier **"Disabled Systems"** for 180 days
- +5 Add Situation Progress

## Option 3 of 3: How could this have happened?

Button text key: `STH_situation.32.a`

### Shows if

The option is only shown if:

- Has Situation Flag: STH Situation.31 C

### Effects

- **The owner:**
  - **Target "target ship":**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Unassign leader
    - Destroy Ship: This
- +20 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
