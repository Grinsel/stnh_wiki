# Incoming Statement from the Dominion

- **Type:** Event
- **ID:** `STH_situation.41`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.41](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.41)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Incoming Statement from the Dominion (text key `STH_situation.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Greetings, I regret to inform you that one of your ships has crossed into our territory without authorization, I am sure you did not mean any insult and are more than happy to pay the price of their cargo in order for our Jem'Hadar official to release your citizens and no doubt you will be doing everything in your power to ensure, such an event does not happen again...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Remember this as target *"insult_target_country"*
    - **Pick a random owned leader:**
      - **Where:**
        - Is not the ruler
      - **Weights:**
        - `base = 1`
        - **Modifier:**
          - `factor = 10000`
          - Leader flag *"weyoun7vorta"* is set
      - Remember this as target *"insult_leader"*

## Options (3)

1. Thre is no record of this being your territory.
2. We wil not accept this!
3. Pay the fee.

## Option 1 of 3: Thre is no record of this being your territory.

Button text key: `STH_situation.41.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** As we have mentioned borders can shift, I am sure you didn't mean to suggest we have lied.

## Option 2 of 3: We wil not accept this!

Button text key: `STH_situation.41.b`

### Effects

- +10 Add Situation Progress
- **The owner:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"

## Option 3 of 3: Pay the fee.

Button text key: `STH_situation.41.c`

### Effects

- -5 Add Situation Progress
- **The owner:**
  - Massive Fixed Alloys Cost: **yes**
  - Gain Latinum -200
  - Large Fixed Minerals Cost: **yes**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Large Fixed Alloys Reward: **yes**
    - Large Fixed Latinum Reward: **yes**
    - Medium Plus Fixed Minerals Reward: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
