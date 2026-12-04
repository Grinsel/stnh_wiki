# Incoming Statement

- **Type:** Event
- **ID:** `STH_situation.39`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.39](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.39)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Incoming Statement (text key `STH_situation.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Greetings from your friends in the Dominion, we welcome your continued exploits close to our borders and greet you as galactic friends. However, we must remind you that our borders are defended most defiantly by our loyal Jem'Hadar soldiers and we would not wish for any misunderstandings to occur especially as borders are known to change.

Please listen to our advice it may help keep your loses down.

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

## Options (2)

1. We don't care for your idle threats.
2. We have noted your observations.

## Option 1 of 2: We don't care for your idle threats.

Button text key: `STH_situation.39.a`

### Effects

- +5 Add Situation Progress
- **The owner:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"

## Option 2 of 2: We have noted your observations.

Button text key: `STH_situation.39.b`

### Effects

- -5 Add Situation Progress
- **The owner:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - **Add Trust:**
      - `amount = 25`
      - Who: Event Target:United Federation Of Planets

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
