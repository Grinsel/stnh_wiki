# Klingon Civil War

- **Type:** Event
- **ID:** `STH_redemption.56`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.56](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Klingon Civil War (text key `STH_redemption.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingon_ship` ([image](https://www.stnewhorizons.org/pictures/klingon.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Exposing the House of Duras has started a chain of events that has set in motion a Klingon Civil War, far earlier than anyone could have expected and has forced the hand of the Romulans, pulling them into the war. Now we shall see which faction is strong enough to lead the Empire as a true Klingon!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Klingon Civil War.
  - Abort Situation: This

## Options (1)

1. Qapla'.

## Option 1 of 1: Qapla'.

Button text key: `STH_redemption.56.a`

### Effects

- Discomendation House Duras: **yes**
- **Pick a random country:**
  - **Where:**
    - Is House Duras: **yes**
  - Remember this as target *"klingon_house_duras_war"*
  - +0.0005 Create Fleet From Naval Cap
  - +0.0005 Create Fleet From Naval Cap
  - Establish Communications No Message: Event Target:Klingon Empire
  - **Add Casus Belli:**
    - Type: Cb Klingon Civil War Rebel
    - Who: Event Target:Klingon Empire
    - `days = 360`
  - **Declare War:**
    - **Target:** event_target:klingon_empire
    - Attacker War Goal: Wg Klingon Civil War Rebel
  - **Every Relation:**
    - **Where:**
      - **Any one of:**
        - **Has Relation Flag:**
          - Who: Prev
          - Flag: HouseAlliance
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Allied Houses
    - Join War: Event Target:Klingon House Duras War
  - **Every Relation:**
    - **Where:**
      - Is Disloyal Great House Country: **yes**
      - **None of these:**
        - Is House Gowron: **yes**
        - Is House Mogh: **yes**
    - Join War: Prev
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.58](https://www.stnewhorizons.org/ai/events/STH_redemption.58.md) after 1 days
  - Join War: Event Target:Klingon House Duras War
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.57](https://www.stnewhorizons.org/ai/events/STH_redemption.57.md) after 1 days

### Triggers events

- [Klingon Empire Decends into Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.57.md) (`STH_redemption.57`)
- [Klingon Empire Decends into Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.58.md) (`STH_redemption.58`)

## Triggered By (1)

Events that fire this event:

- [Discommendation](https://www.stnewhorizons.org/ai/events/STH_redemption.33.md) (`STH_redemption.33`) - via option 4 "Expose the House of Duras."

## Triggers (2)

Events this event fires:

- [Klingon Empire Decends into Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.57.md) (`STH_redemption.57`) - from option 1
- [Klingon Empire Decends into Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.58.md) (`STH_redemption.58`) - from option 1

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`)
- depth 3: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) (`STH_redemption.38`)
- depth 4: [Discommendation](https://www.stnewhorizons.org/ai/events/STH_redemption.33.md) (`STH_redemption.33`)
- depth 5: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.56.md) (`STH_redemption.56`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
