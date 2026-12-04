# Discommendation

- **Type:** Event
- **ID:** `STH_redemption.33`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.33](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Discommendation (text key `STH_redemption.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Worf, you stand before the High Council, whilst you were in your rights as Klingon to enact the Right of Vengence, with it lies any chance of clearing your family name. If we may speak off the record... your father knew too well that challenging Duras at this time would lead to open revolt within the Empire. The House of Duras is too strong right now to challenge and the death of their leader at the hands of a member of Starfleet only strengthens the backing they have.

For the good of the Empire we need you to bear this disgrace a while longer whilst the future of the Empire is solidified.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"worfLeader"* is set
    - Remember this as target *"worfLeader"*
- **Otherwise:**
  - **Target "united federation of planets":**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"worfLeader"* is set
      - Remember this as target *"worfLeader"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.36](https://www.stnewhorizons.org/ai/events/STH_redemption.36.md) after 5 days

## Options (4)

1. How could this happen?
2. Discommendation?
3. Accept Discommendation.
4. Expose the House of Duras.

## Option 1 of 4: How could this happen?

Button text key: `STH_redemption.33.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The House of Duras is powerful and has many backers, and most will not accept that they have colluded with the Romulans. Duras' disgrace is his own and his bid for the Chancellorship ends today, but his family remains strong and powerful.

## Option 2 of 4: Discommendation?

Button text key: `STH_redemption.33.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The House of Mogh will formally accept the Dishonour upon it for the sake of the Empire.

## Option 3 of 4: Accept Discommendation.

Button text key: `STH_redemption.33.c`

### Effects

- Discomendation House Mogh: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_redemption.38](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) after 2 days

### Triggers events

- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) (`STH_redemption.38`)

## Option 4 of 4: Expose the House of Duras.

Button text key: `STH_redemption.33.d`

### Effects

- Trigger event [STH_redemption.56](https://www.stnewhorizons.org/ai/events/STH_redemption.56.md) after 10 days

### Triggers events

- [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.56.md) (`STH_redemption.56`)

## Triggered By (1)

Events that fire this event:

- [Worf Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.31.md) (`STH_redemption.31`) - via option 1 "Duras is Dead."

## Triggers (3)

Events this event fires:

- [Duras Dead](https://www.stnewhorizons.org/ai/events/STH_redemption.36.md) (`STH_redemption.36`) - from the event's own effects (not a specific option)
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) (`STH_redemption.38`) - from option 3
- [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.56.md) (`STH_redemption.56`) - from option 4

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`)
- depth 3: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) (`STH_redemption.38`)
- depth 4: [Discommendation](https://www.stnewhorizons.org/ai/events/STH_redemption.33.md) (`STH_redemption.33`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
