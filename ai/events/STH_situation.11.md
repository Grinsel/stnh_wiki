# Security Report

- **Type:** Event
- **ID:** `STH_situation.11`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.11](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.11)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Security Report (text key `STH_situation.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings, my name is \[security_leader.GetName\] our security services have identified a gap in the Cardassian defenses, and believe we have an opportunity to target one of their Starbases which poses a direct risk to our border security.

We need authorisation to conduct a covert operation into Cardassian space to take down this threat.

## Description variant 2 of 2

I bring you a report from our Obsidian Order operatives in the field, we have identified a gap within the security grid at a Federation Starbase, which is now ripe for us to attack.

We must act quickly before Starfleet plugs this gap and the chance goes begging!

## Trigger Conditions

The event can only fire if:

- Current Situation Approach: Engage Section 31. OR Current Situation Approach: Engage the Obsidian Order.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Intel Leader: **yes**
    - Remember this as target *"security_leader"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is AI-controlled
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Remember this as target *"ship_target_country"*
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Remember this as target *"ship_target_country"*

## Options (1)

1. Order the mission.

## Option 1 of 1: Order the mission.

Button text key: `STH_situation.11.a`

### Effects

- **The owner:**
  - **Target "security leader":**
    - +100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Is the same as Target "ship target country"
  - **Random Owned Starbase:**
    - **If the following is true:**
      - **Count Starbase Modules:**
        - Type: Shipyard
        - Count: at least 1
    - **Then do:**
      - Espionage Sabotage Starbase Module: **yes**
    - **Otherwise, if:**
      - Has Nonshipyard Starbase Buildings: **yes**
    - **Then do:**
      - Espionage Sabotage Starbase Building: **yes**
- +10 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
