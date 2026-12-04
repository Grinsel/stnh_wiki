# Message from the Klingon Empire

- **Type:** Event
- **ID:** `STH_redemption.48`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.48](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.48)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Message from the Klingon Empire (text key `STH_redemption.48.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Qapla' to our allies! I invite you to travel to Qo'noS to celebrate in my ascension to my rightful position as ruler of the Klingon Empire, no thanks to the help that you provided.

I look forward to showing your representative a true Klingon welcome!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"klingon_ruler"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Qunos
  - Remember this as target *"klingon_homeworld_location"*

## Options (2)

1. Send a representative.
2. We have served our part.

## Option 1 of 2: Send a representative.

Button text key: `STH_redemption.48.a`

### Effects

- **Enable special project:**
  - Name: Rite of Succession
  - Location: Event Target:Klingon Homeworld Location
- **If the following is true:**
  - **For any owned leader where:**
    - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Rite of Succession
    - Location: Event Target:Klingon Homeworld Location
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Klingon Civil War.
  - Set Situation Locked: **yes**

## Option 2 of 2: We have served our part.

Button text key: `STH_redemption.48.b`

### Effects

- ***Behind the scenes:***
  - **Target "klingon empire":**
    - Trigger event [STH_redemption.50](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) after 5 days

### Triggers events

- [Rebel Attack](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) (`STH_redemption.50`)

## Triggered By (1)

Events that fire this event:

- [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`) - via option 1 "Send the invites."

## Triggers (1)

Events this event fires:

- [Rebel Attack](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) (`STH_redemption.50`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`)
- depth 1: [Message from the Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.48.md) (`STH_redemption.48`) <- **this event**
- depth 1: [Rebel Attack](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) (`STH_redemption.50`)
- depth 2: [`STH_redemption.49`](https://www.stnewhorizons.org/ai/events/STH_redemption.49.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
