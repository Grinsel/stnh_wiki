# Incoming Transmission from \[insult_leader.GetName\]

- **Type:** Event
- **ID:** `STH_situation.12`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.12](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.12)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Incoming Transmission from \[insult_leader.GetName\] (text key `STH_situation.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Federation Fools, my government may not officially sanction this communication, but let it be known that \[insult_leader.GetName\] sees you for what you really are... cowards! Standing in the way of Cardassian greatness and you shall soon know the full power of Cardassia!

## Description variant 2 of 2

Whilst many within Starfleet would not approve of me sending this message, let it be known I am watching you Cardassians! We know the games you play and we have our phasers armed and ready.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is AI-controlled
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Remember this as target *"insult_target_country"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - **Pick a random owned leader:**
      - **Where:**
        - Is not the ruler
      - Remember this as target *"insult_leader"*
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Remember this as target *"insult_target_country"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - **Pick a random owned leader:**
      - **Where:**
        - Is not the ruler
      - Remember this as target *"insult_leader"*

## Options (2)

1. You shall regret this!
2. We will not be provoked!

## Option 1 of 2: You shall regret this!

Button text key: `STH_situation.12.a`

### Effects

- +5 Add Situation Progress

## Option 2 of 2: We will not be provoked!

Button text key: `STH_situation.12.b`

### Effects

- -5 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
