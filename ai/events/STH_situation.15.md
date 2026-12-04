# Senior Leader Unhappy

- **Type:** Event
- **ID:** `STH_situation.15`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.15](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.15)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Senior Leader Unhappy (text key `STH_situation.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

I wish to officially lodge my concerns with the way we are handling the increasing tensions along the Cardassian Border, I am growing increasingly concerned that they are taking advantage of our desire for peace! We should be showing them force, and reminding them that Starfleet will not be pushed around.

## Description variant 2 of 2

Legate, I have been a humble servant of the Cardassian people for many years now and I must formally raise my objections to our approach to allowing the Federation to continue their uncontrolled expansion into our territory that should be ours.

When will you put our people first.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is not the ruler
    - Remember this as target *"insult_leader"*
    - **Set Timed Leader Flag:**
      - Flag: Insult Leader
      - `days = 10`

## Options (2)

1. Support \[insult_leader.GetName\].
2. Reject the Concerns.

## Option 1 of 2: Support \[insult_leader.GetName\].

Button text key: `STH_situation.15.a`

### Effects

- +5 Add Situation Progress
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"insult_leader"* is set
    - +150 Add Experience

## Option 2 of 2: Reject the Concerns.

Button text key: `STH_situation.15.b`

### Effects

- -5 Add Situation Progress
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"insult_leader"* is set
    - -150 Add Experience
    - **Randomly choose one of:**
      - **80:**
      - **20:**
        - Gain trait: **Stressed**

## Flags set by this event

`insult_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
