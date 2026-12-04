# STH_redemption.55

- **Type:** Event
- **ID:** `STH_redemption.55`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.55](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_redemption_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Global flag *"redemption_event_duras"* is set
- **Then do:**
  - **If the following is true:**
    - Global flag *"redemption_event_support_high"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Is House Gowron: **yes**
      - Gain Energy Credits +10000, Dilithium +5000, Topaline +5000, Alloys +15000, Trained Officers +5000
      - +0.0005 Create Fleet From Naval Cap
      - +0.0005 Create Fleet From Naval Cap
      - +0.0005 Create Fleet From Naval Cap
  - **If the following is true:**
    - Global flag *"redemption_event_support_medium"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Is House Gowron: **yes**
      - Gain Energy Credits +7500, Dilithium +2500, Topaline +2500, Alloys +10000, Trained Officers +2500
      - +0.0005 Create Fleet From Naval Cap
      - +0.0005 Create Fleet From Naval Cap
  - **If the following is true:**
    - Global flag *"redemption_event_support_low"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Is House Gowron: **yes**
      - Gain Energy Credits +2500, Dilithium +500, Topaline +500, Alloys +5000, Trained Officers +500
      - +0.0005 Create Fleet From Naval Cap
- **If the following is true:**
  - Global flag *"redemption_event_gowron"* is set
- **Then do:**
  - **If the following is true:**
    - Global flag *"redemption_event_support_high"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Is House Duras: **yes**
      - Gain Energy Credits +10000, Dilithium +5000, Topaline +5000, Alloys +15000, Trained Officers +5000
      - +0.0005 Create Fleet From Naval Cap
      - +0.0005 Create Fleet From Naval Cap
      - +0.0005 Create Fleet From Naval Cap
  - **If the following is true:**
    - Global flag *"redemption_event_support_medium"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Is House Duras: **yes**
      - Gain Energy Credits +7500, Dilithium +2500, Topaline +2500, Alloys +10000, Trained Officers +2500
      - +0.0005 Create Fleet From Naval Cap
      - +0.0005 Create Fleet From Naval Cap
  - **If the following is true:**
    - Global flag *"redemption_event_support_low"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Is House Duras: **yes**
      - Gain Energy Credits +2500, Dilithium +500, Topaline +500, Alloys +5000, Trained Officers +500
      - +0.0005 Create Fleet From Naval Cap

## Triggered By (3)

Events that fire this event:

- [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`) - via option 1 "Provide Max Resources.", option 2 "Provide Normal Resources.", option 3 "Provide Min Resources."
- [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.60.md) (`STH_redemption.60`) - via option 2 "We need no help!"
- [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`) - via option 1 "Deliver the Resources."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`)
- depth 1: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- depth 1: [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md) <- **this event**
- depth 2: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.60.md) (`STH_redemption.60`)
- depth 2: [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`)
- depth 3: [No sign of any ships](https://www.stnewhorizons.org/ai/events/STH_redemption.65.md) (`STH_redemption.65`)
- depth 4: [Federation agrees to help](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) (`STH_redemption.62`)
- depth 4: [Federation refuses to help](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) (`STH_redemption.63`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
